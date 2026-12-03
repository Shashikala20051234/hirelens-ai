package com.hirelens.util;

import com.hirelens.dto.DashboardDtos;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class TimeSeriesUtil {

    private TimeSeriesUtil() {
    }

    public static List<DashboardDtos.TimePointResponse> fillDaily(List<Object[]> rows, int days) {
        Map<LocalDate, Long> values = new HashMap<>();
        if (rows != null) {
            for (Object[] row : rows) {
                if (row == null || row.length < 2) {
                    continue;
                }
                LocalDate day = toLocalDate(row[0]);
                if (day == null) {
                    continue;
                }
                long count = row[1] instanceof Number number ? number.longValue() : 0L;
                values.put(day, count);
            }
        }
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        List<DashboardDtos.TimePointResponse> result = new ArrayList<>();
        for (int i = days - 1; i >= 0; i--) {
            LocalDate day = today.minusDays(i);
            result.add(new DashboardDtos.TimePointResponse(day.toString(), values.getOrDefault(day, 0L)));
        }
        return result;
    }

    public static Instant sinceDays(int days) {
        return Instant.now().minusSeconds(days * 86400L);
    }

    private static LocalDate toLocalDate(Object value) {
        if (value instanceof LocalDate localDate) {
            return localDate;
        }
        if (value instanceof java.sql.Date sqlDate) {
            return sqlDate.toLocalDate();
        }
        if (value instanceof java.util.Date date) {
            return date.toInstant().atZone(ZoneOffset.UTC).toLocalDate();
        }
        if (value instanceof java.time.OffsetDateTime odt) {
            return odt.toLocalDate();
        }
        if (value instanceof java.time.LocalDateTime ldt) {
            return ldt.toLocalDate();
        }
        if (value instanceof String text && text.length() >= 10) {
            try {
                return LocalDate.parse(text.substring(0, 10));
            } catch (RuntimeException ignored) {
                return null;
            }
        }
        return null;
    }
}
