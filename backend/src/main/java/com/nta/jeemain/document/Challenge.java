package com.nta.jeemain.document;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;

@Data
@Document(collection = "challenges")
public class Challenge {
    @Id private String id;

    @Field("reg_id")           private String regId;
    @Field("question_id")      private String questionId;
    @Field("shift_id")         private String shiftId;
    @Field("claimed_answer")   private String claimedAnswer;
    @Field("evidence_text")    private String evidenceText;
    @Field("evidence_file")    private String evidenceFile;
    @Field("fee_paid")         private double feePaid;
    @Field("payment_txn_id")   private String paymentTxnId;
    @Field("challenge_status") private String challengeStatus; // Submitted|Under_Review|Accepted|Rejected
    @Field("fee_refunded")     private boolean feeRefunded;
    @Field("reviewed_by")      private String reviewedBy;
    @Field("review_remarks")   private String reviewRemarks;
    @Field("submitted_at")     private LocalDateTime submittedAt;
    @Field("reviewed_at")      private LocalDateTime reviewedAt;
}
