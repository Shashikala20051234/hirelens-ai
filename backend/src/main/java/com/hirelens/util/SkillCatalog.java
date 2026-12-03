package com.hirelens.util;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * A curated, deterministic catalog of technical skills.
 *
 * <p>The catalog is intentionally explicit so extraction and matching are explainable.
 * It can be replaced or augmented by a semantic classifier later without changing
 * the public matching contract.</p>
 */
@Component
public class SkillCatalog {

    public record SkillDefinition(String name, String category, List<String> aliases, String learningResource) {
    }

    private static final List<SkillDefinition> DEFINITIONS = List.of(
            // Programming languages
            skill("Java", "Programming Language", "Oracle Java tutorials and build a small REST service", "java"),
            skill("Python", "Programming Language", "Python official tutorial and automate a data task", "python"),
            skill("JavaScript", "Programming Language", "MDN JavaScript guide and build an interactive page", "javascript", "js"),
            skill("TypeScript", "Programming Language", "TypeScript handbook and convert a JavaScript project", "typescript"),
            skill("C++", "Programming Language", "Learn C++ fundamentals and complete a data-structures exercise", "c++", "cpp"),
            skill("C#", "Programming Language", "Microsoft C# learning path and build a console application", "c#", "csharp"),
            skill("Go", "Programming Language", "Tour of Go and build a small HTTP service", "golang"),
            skill("Rust", "Programming Language", "The Rust Book and build a command-line tool", "rust"),
            skill("Kotlin", "Programming Language", "Kotlin documentation and build an Android or JVM sample", "kotlin"),
            skill("Swift", "Programming Language", "Swift tutorials and build a small iOS interface", "swift"),
            skill("PHP", "Programming Language", "PHP manual and build a simple CRUD application", "php"),
            skill("Ruby", "Programming Language", "Ruby learning resources and build a scripting exercise", "ruby"),
            skill("Scala", "Programming Language", "Scala documentation and functional programming exercises", "scala"),
            skill("MATLAB", "Programming Language", "MATLAB Onramp and complete a numerical analysis task", "matlab"),
            skill("SQL", "Database", "PostgreSQL exercises covering joins, aggregation and window functions", "sql"),
            skill("HTML", "Frontend", "MDN HTML basics and build an accessible page", "html", "html5"),
            skill("CSS", "Frontend", "MDN CSS layout guide and practise Flexbox and Grid", "css", "css3"),
            skill("Bash", "Cloud & DevOps", "Shell scripting guide and automate a local workflow", "bash", "shell scripting"),

            // Backend and APIs
            skill("Spring Boot", "Backend", "Spring Boot guides: build a REST API with JPA and validation", "spring boot", "springboot"),
            skill("Spring MVC", "Backend", "Spring MVC reference and build controller-based endpoints", "spring mvc"),
            skill("Spring Security", "Backend", "Spring Security reference and add JWT authentication", "spring security"),
            skill("Hibernate", "Backend", "Hibernate user guide and practise entity mappings", "hibernate"),
            skill("JPA", "Backend", "Jakarta Persistence specification and repository exercises", "jpa", "java persistence api"),
            skill("REST API", "Backend", "REST API design guide and document an API with OpenAPI", "rest api", "rest apis", "restful api", "restful apis", "restful services"),
            skill("Microservices", "Backend", "Microservices patterns guide and design a bounded service", "microservices", "micro services"),
            skill("GraphQL", "Backend", "GraphQL official tutorial and build a schema and resolver", "graphql"),
            skill("Node.js", "Backend", "Node.js learn path and build an Express service", "node.js", "nodejs"),
            skill("Express.js", "Backend", "Express.js guide and build a small REST API", "express.js", "expressjs"),
            skill("Django", "Backend", "Django tutorial and build a database-backed web app", "django"),
            skill("Flask", "Backend", "Flask quickstart and build a JSON API", "flask"),
            skill("FastAPI", "Backend", "FastAPI tutorial and build a typed API", "fastapi"),
            skill("ASP.NET Core", "Backend", "ASP.NET Core tutorials and build a Web API", "asp.net core", "aspnet core"),
            skill("gRPC", "Backend", "gRPC basics and build a service with Protocol Buffers", "grpc"),
            skill("Kafka", "Backend", "Apache Kafka quickstart and build a producer-consumer demo", "kafka", "apache kafka"),
            skill("RabbitMQ", "Backend", "RabbitMQ tutorials and implement a work queue", "rabbitmq"),
            skill("WebSocket", "Backend", "WebSocket API guide and build a live update demo", "websocket", "websockets"),

            // Frontend
            skill("React", "Frontend", "React documentation: components, hooks and data fetching", "react", "react.js", "reactjs"),
            skill("Angular", "Frontend", "Angular tutorial and build a routed application", "angular", "angularjs"),
            skill("Vue.js", "Frontend", "Vue.js guide and build a reactive interface", "vue.js", "vuejs", "vue"),
            skill("Next.js", "Frontend", "Next.js learn course and build a server-rendered page", "next.js", "nextjs"),
            skill("Redux", "Frontend", "Redux essentials and manage shared application state", "redux"),
            skill("Tailwind CSS", "Frontend", "Tailwind CSS docs and build a responsive component library", "tailwind css", "tailwindcss"),
            skill("Bootstrap", "Frontend", "Bootstrap documentation and build a responsive layout", "bootstrap"),
            skill("React Native", "Frontend", "React Native tutorial and build a mobile screen", "react native"),
            skill("Flutter", "Frontend", "Flutter codelab and build a cross-platform screen", "flutter"),

            // Databases
            skill("PostgreSQL", "Database", "PostgreSQL tutorial and practise indexing and query plans", "postgresql", "postgres", "psql"),
            skill("MySQL", "Database", "MySQL tutorial and practise schema design", "mysql"),
            skill("Oracle Database", "Database", "Oracle Database learning path and SQL practice", "oracle database", "oracle db"),
            skill("Microsoft SQL Server", "Database", "SQL Server tutorials and T-SQL exercises", "sql server", "mssql", "microsoft sql server"),
            skill("MongoDB", "Database", "MongoDB university basics and model a document schema", "mongodb", "mongo"),
            skill("Redis", "Database", "Redis university basics and implement caching", "redis"),
            skill("Cassandra", "Database", "Cassandra fundamentals and design a partition key", "cassandra"),
            skill("Elasticsearch", "Database", "Elasticsearch guide and build a search index", "elasticsearch", "elastic search"),
            skill("DynamoDB", "Database", "DynamoDB developer guide and model access patterns", "dynamodb"),
            skill("SQLite", "Database", "SQLite documentation and build a local database", "sqlite"),
            skill("MariaDB", "Database", "MariaDB knowledge base and SQL exercises", "mariadb"),

            // Cloud and DevOps
            skill("AWS", "Cloud & DevOps", "AWS Skill Builder fundamentals and deploy a small service", "aws", "amazon web services"),
            skill("Azure", "Cloud & DevOps", "Microsoft Learn Azure fundamentals", "azure", "microsoft azure"),
            skill("Google Cloud", "Cloud & DevOps", "Google Cloud learning path and deploy a sample app", "google cloud", "gcp", "google cloud platform"),
            skill("Docker", "Cloud & DevOps", "Docker get-started guide and containerise an application", "docker"),
            skill("Kubernetes", "Cloud & DevOps", "Kubernetes tutorials and deploy a container locally", "kubernetes", "k8s"),
            skill("Jenkins", "Cloud & DevOps", "Jenkins handbook and build a simple pipeline", "jenkins"),
            skill("GitHub Actions", "Cloud & DevOps", "GitHub Actions documentation and create a CI workflow", "github actions"),
            skill("GitLab CI", "Cloud & DevOps", "GitLab CI/CD documentation and create a pipeline", "gitlab ci", "gitlab ci/cd"),
            skill("Terraform", "Cloud & DevOps", "Terraform tutorials and provision a local resource", "terraform"),
            skill("Ansible", "Cloud & DevOps", "Ansible basics and automate configuration", "ansible"),
            skill("Linux", "Cloud & DevOps", "Linux command-line fundamentals and shell practice", "linux", "unix"),
            skill("Nginx", "Cloud & DevOps", "Nginx beginner guide and configure a reverse proxy", "nginx"),
            skill("Prometheus", "Cloud & DevOps", "Prometheus getting started and instrument a service", "prometheus"),
            skill("Grafana", "Cloud & DevOps", "Grafana tutorials and build an operational dashboard", "grafana"),
            skill("CI/CD", "Cloud & DevOps", "Continuous delivery guide and automate build and deploy", "ci/cd", "cicd", "continuous integration"),

            // Data and machine learning
            skill("Machine Learning", "Data & ML", "Machine Learning Crash Course and train an evaluation-first model", "machine learning"),
            skill("Deep Learning", "Data & ML", "Deep Learning specialisation fundamentals", "deep learning"),
            skill("TensorFlow", "Data & ML", "TensorFlow tutorials and train an image classifier", "tensorflow"),
            skill("PyTorch", "Data & ML", "PyTorch tutorials and train a small neural network", "pytorch"),
            skill("scikit-learn", "Data & ML", "scikit-learn user guide and build a classification pipeline", "scikit-learn", "sklearn"),
            skill("Pandas", "Data & ML", "Pandas documentation and clean a real dataset", "pandas"),
            skill("NumPy", "Data & ML", "NumPy quickstart and practise array operations", "numpy"),
            skill("Data Analysis", "Data & ML", "Google Data Analytics foundations and analyse a public dataset", "data analysis", "data analytics"),
            skill("Data Visualization", "Data & ML", "Data visualisation guide and build a clear chart set", "data visualization", "data visualisation"),
            skill("Power BI", "Data & ML", "Microsoft Power BI learning path and build a report", "power bi", "powerbi"),
            skill("Tableau", "Data & ML", "Tableau free training videos and build a dashboard", "tableau"),
            skill("Apache Spark", "Data & ML", "Spark quickstart and process a dataset", "apache spark"),
            skill("Hadoop", "Data & ML", "Hadoop fundamentals and run a MapReduce example", "hadoop"),
            skill("Airflow", "Data & ML", "Apache Airflow tutorials and create a data pipeline", "airflow", "apache airflow"),
            skill("NLP", "Data & ML", "Natural language processing fundamentals and text classification", "nlp", "natural language processing"),
            skill("Computer Vision", "Data & ML", "Computer vision fundamentals and image classification", "computer vision"),
            skill("Statistics", "Data & ML", "Practical statistics for data science", "statistics"),

            // Testing
            skill("JUnit", "Testing", "JUnit 5 user guide and write parameterised tests", "junit", "junit5"),
            skill("Mockito", "Testing", "Mockito documentation and test service collaborators", "mockito"),
            skill("Jest", "Testing", "Jest documentation and test React components", "jest"),
            skill("Cypress", "Testing", "Cypress real-world testing and cover a user flow", "cypress"),
            skill("Selenium", "Testing", "Selenium documentation and automate a browser flow", "selenium"),
            skill("Playwright", "Testing", "Playwright documentation and write an end-to-end test", "playwright"),
            skill("Unit Testing", "Testing", "Testing pyramid guide and add unit tests to a project", "unit testing", "unit tests"),
            skill("TDD", "Testing", "Test-driven development by example", "tdd", "test driven development"),

            // Tools and practices
            skill("Git", "Tools & Practice", "Pro Git book and practise branching workflows", "git"),
            skill("GitHub", "Tools & Practice", "GitHub Skills and collaborate through pull requests", "github"),
            skill("Jira", "Tools & Practice", "Jira essentials and manage an agile backlog", "jira"),
            skill("Postman", "Tools & Practice", "Postman learning centre and build an API collection", "postman"),
            skill("Maven", "Tools & Practice", "Maven getting-started guide and manage a Java build", "maven"),
            skill("Gradle", "Tools & Practice", "Gradle guides and configure a Java build", "gradle"),
            skill("npm", "Tools & Practice", "npm documentation and manage project dependencies", "npm"),
            skill("Webpack", "Tools & Practice", "Webpack concepts and configure a bundle", "webpack"),
            skill("Vite", "Tools & Practice", "Vite guide and scaffold a frontend project", "vite"),
            skill("Figma", "Tools & Practice", "Figma learn and prototype a product flow", "figma"),
            skill("Agile", "Tools & Practice", "Agile fundamentals and work in short iterations", "agile"),
            skill("Scrum", "Tools & Practice", "Scrum guide and practise ceremony facilitation", "scrum"),
            skill("System Design", "Tools & Practice", "System design primer and document a scalable design", "system design", "software design"),
            skill("Object-Oriented Programming", "Tools & Practice", "OOP principles and refactor a small codebase", "object-oriented programming", "object oriented programming", "oop"),
            skill("Data Structures", "Tools & Practice", "Data structures course and solve practice problems", "data structures"),
            skill("Algorithms", "Tools & Practice", "Algorithm design practice and complexity analysis", "algorithms"),
            skill("Networking", "Tools & Practice", "Computer networking fundamentals", "networking", "computer networks"),
            skill("Cybersecurity", "Tools & Practice", "OWASP Top 10 and practise secure coding", "cybersecurity", "cyber security"),
            skill("Problem Solving", "Tools & Practice", "Structured problem-solving practice", "problem solving"),
            skill("Communication", "Tools & Practice", "Technical communication and presentation practice", "communication"),
            skill("Leadership", "Tools & Practice", "Team leadership and mentoring practice", "leadership")
    );

    private static final Map<String, SkillDefinition> BY_NAME = new LinkedHashMap<>();
    private static final Map<String, SkillDefinition> BY_ALIAS = new LinkedHashMap<>();
    private static final List<SkillPattern> PATTERNS = new ArrayList<>();

    static {
        for (SkillDefinition definition : DEFINITIONS) {
            BY_NAME.put(normalizeKey(definition.name()), definition);
            for (String alias : definition.aliases()) {
                BY_ALIAS.put(normalizeKey(alias), definition);
            }
            for (String alias : allAliases(definition)) {
                PATTERNS.add(new SkillPattern(definition.name(), compile(alias)));
            }
        }
    }

    public List<SkillDefinition> all() {
        return DEFINITIONS;
    }

    public Optional<SkillDefinition> resolve(String input) {
        if (input == null || input.isBlank()) {
            return Optional.empty();
        }
        String key = normalizeKey(input);
        SkillDefinition match = BY_NAME.get(key);
        if (match == null) {
            match = BY_ALIAS.get(key);
        }
        return Optional.ofNullable(match);
    }

    public String canonicalName(String input) {
        return resolve(input).map(SkillDefinition::name).orElse(null);
    }

    public String categoryOf(String canonicalName) {
        return resolve(canonicalName).map(SkillDefinition::category).orElse("Other");
    }

    public String learningResource(String canonicalName) {
        return resolve(canonicalName)
                .map(SkillDefinition::learningResource)
                .orElse("Find a focused course and build a small portfolio project using this skill.");
    }

    /**
     * Extract canonical skill names using curated aliases and token boundaries.
     * This is rule-based keyword extraction, not a language model.
     */
    public Set<String> extract(String text) {
        Set<String> found = new LinkedHashSet<>();
        if (text == null || text.isBlank()) {
            return found;
        }
        String haystack = text.replace('\u0000', ' ');
        for (SkillPattern skillPattern : PATTERNS) {
            Matcher matcher = skillPattern.pattern().matcher(haystack);
            if (matcher.find()) {
                found.add(skillPattern.canonicalName());
            }
        }
        return found;
    }

    private static SkillDefinition skill(String name, String category, String resource, String... aliases) {
        return new SkillDefinition(name, category, List.of(aliases), resource);
    }

    private static List<String> allAliases(SkillDefinition definition) {
        Set<String> values = new LinkedHashSet<>(definition.aliases());
        values.add(definition.name());
        return List.copyOf(values);
    }

    private static String normalizeKey(String value) {
        return value.toLowerCase().trim().replaceAll("\\s+", " ");
    }

    private static Pattern compile(String alias) {
        String[] tokens = alias.trim().split("\\s+");
        StringBuilder regex = new StringBuilder("(?<![\\p{L}\\p{N}])");
        for (int i = 0; i < tokens.length; i++) {
            if (i > 0) {
                regex.append("\\s+");
            }
            regex.append(Pattern.quote(tokens[i]));
        }
        regex.append("(?![\\p{L}\\p{N}])");
        return Pattern.compile(regex.toString(), Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE);
    }

    private record SkillPattern(String canonicalName, Pattern pattern) {
    }
}
