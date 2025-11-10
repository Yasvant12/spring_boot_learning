package com.ecommerce.multivendor.entity;

import com.ecommerce.multivendor.domain.PaymentStatus;
import lombok.Data;

@Data
public class PaymentDetails {


    private String paymentId;

    private String razorpayPaymentLinkId;

    private String razorpayPaymentLinkReferenceId;

    private String razorpayPaymentLinkStatus;

    private String razorpaymentIdZWSP;

    private PaymentStatus paymentStatus;

}
