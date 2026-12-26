# ---- Étape 1 : compilation avec Maven ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
# Les dépendances d'abord : elles restent en cache tant que pom.xml ne change pas.
COPY pom.xml .
RUN mvn -B -q dependency:go-offline
COPY src ./src
RUN mvn -B -q package -DskipTests

# ---- Étape 2 : image d'exécution légère ----
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
RUN addgroup -S oijd && adduser -S oijd -G oijd && mkdir -p /app/uploads && chown oijd:oijd /app/uploads
COPY --from=build /app/target/oijd-api-*.jar app.jar
USER oijd
ENV STOCKAGE_DOSSIER=/app/uploads
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
