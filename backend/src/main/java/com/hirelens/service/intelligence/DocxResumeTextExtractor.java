package com.hirelens.service.intelligence;

import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.apache.poi.xwpf.usermodel.XWPFTable;
import org.apache.poi.xwpf.usermodel.XWPFTableCell;
import org.apache.poi.xwpf.usermodel.XWPFTableRow;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.IOException;

@Component
public class DocxResumeTextExtractor implements ResumeTextExtractor {

    @Override
    public boolean supports(String filename, String contentType) {
        return filename != null && filename.toLowerCase().endsWith(".docx");
    }

    @Override
    public String extract(byte[] content) {
        try (XWPFDocument document = new XWPFDocument(new ByteArrayInputStream(content))) {
            StringBuilder text = new StringBuilder();
            for (XWPFParagraph paragraph : document.getParagraphs()) {
                if (!paragraph.getText().isBlank()) {
                    text.append(paragraph.getText().trim()).append('\n');
                }
            }
            for (XWPFTable table : document.getTables()) {
                for (XWPFTableRow row : table.getRows()) {
                    for (XWPFTableCell cell : row.getTableCells()) {
                        String cellText = cell.getText();
                        if (cellText != null && !cellText.isBlank()) {
                            text.append(cellText.trim()).append('\n');
                        }
                    }
                }
            }
            return text.toString();
        } catch (IOException ex) {
            throw new IllegalStateException("The DOCX file could not be read. It may be corrupted.", ex);
        }
    }
}
