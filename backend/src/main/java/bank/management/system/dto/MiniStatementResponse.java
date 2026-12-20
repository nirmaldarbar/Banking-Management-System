package bank.management.system.dto;

import java.util.List;

public record MiniStatementResponse(String bankName, String cardNumber, List<TransactionDto> transactions, long balance) {
}
