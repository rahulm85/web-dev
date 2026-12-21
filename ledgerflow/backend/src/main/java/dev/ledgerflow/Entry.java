package dev.ledgerflow;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
@Entity
public class Entry {
 public enum Type { INCOME, EXPENSE }
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String description;
 public BigDecimal amount;
 @Enumerated(EnumType.STRING) public Type type;
 public LocalDate date;
 public String category;
}