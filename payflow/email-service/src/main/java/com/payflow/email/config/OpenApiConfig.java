package com.payflow.email.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI emailServiceOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("PayFlow – Email Service API")
                        .description("Sends rich HTML transaction notification emails to users")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("PayFlow Team")
                                .email("support@payflow.com")));
    }
}
