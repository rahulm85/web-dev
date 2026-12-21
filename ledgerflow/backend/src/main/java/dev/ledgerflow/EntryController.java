package dev.ledgerflow;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
@RestController
@RequestMapping("/api/entries")
@CrossOrigin(origins="http://localhost:4200")
public class EntryController {
 private final EntryRepository repo;
 public EntryController(EntryRepository repo) { this.repo=repo; }
 public record Input(@NotBlank String description, @NotNull @DecimalMin("0.01") @Digits(integer=12,fraction=2) BigDecimal amount, @NotNull Entry.Type type, @NotNull LocalDate date, @NotBlank String category) {}
 private void copy(Entry e, Input i) {
  e.description=i.description(); e.amount=i.amount(); e.type=i.type(); e.date=i.date(); e.category=i.category();
 }
 private Entry find(Long id) { return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND)); }
 @GetMapping public List<Entry> list() { return repo.findAll(); }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Entry create(@Valid @RequestBody Input i) { Entry e=new Entry(); copy(e,i); return repo.save(e); }
 @PutMapping("/{id}") public Entry update(@PathVariable Long id,@Valid @RequestBody Input i) { Entry e=find(id); copy(e,i); return repo.save(e); }
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { repo.delete(find(id)); }
}