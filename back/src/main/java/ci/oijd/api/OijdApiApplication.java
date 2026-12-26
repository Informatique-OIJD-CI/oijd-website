package ci.oijd.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class OijdApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(OijdApiApplication.class, args);
    }
}
