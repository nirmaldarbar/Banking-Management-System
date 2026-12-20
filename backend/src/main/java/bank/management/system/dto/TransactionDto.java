package bank.management.system.dto;

import java.time.LocalDateTime;

public record TransactionDto(LocalDateTime date, String type, long amount) {
}
