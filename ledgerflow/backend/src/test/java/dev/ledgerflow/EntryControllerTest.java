package dev.ledgerflow;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest(properties="spring.datasource.url=jdbc:h2:mem:test")
@AutoConfigureMockMvc
class EntryControllerTest {
 @Autowired MockMvc mvc;
 @Test void createAndList() throws Exception {
  mvc.perform(post("/api/entries").contentType("application/json").content("{\"description\":\"Salary\",\"amount\":1200,\"type\":\"INCOME\",\"date\":\"2026-01-01\",\"category\":\"Work\"}")).andExpect(status().isCreated());
  mvc.perform(get("/api/entries")).andExpect(status().isOk()).andExpect(jsonPath("$[0].description").value("Salary"));
 }
 @Test void rejectsInvalidAmount() throws Exception {
  mvc.perform(post("/api/entries").contentType("application/json").content("{\"description\":\"Bad\",\"amount\":0,\"type\":\"EXPENSE\",\"date\":\"2026-01-01\",\"category\":\"Other\"}")).andExpect(status().isBadRequest());
 }
}