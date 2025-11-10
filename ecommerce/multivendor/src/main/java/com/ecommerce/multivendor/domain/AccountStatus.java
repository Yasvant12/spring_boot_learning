package com.ecommerce.multivendor.domain;

public enum AccountStatus {

    PENDING_VERIFICATION,  //Account is created but not yet verified
    ACTIVE,  // account is active and in good standing
    SUSPENDED, // account is temporarily suspended,possibley due to voilation
    BANNED,  //account is permanently banned due to several voilations
    DEACTIVATED, //Account is deactivate user may have deactivate it
    CLOSED //Account is permanently closed,possibly at user request
}
