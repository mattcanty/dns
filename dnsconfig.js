var NON_REG = NewRegistrar("none", "NONE");
var R53 = NewDnsProvider("r53", "ROUTE53");
var DSP_CLOUDFLARE = NewDnsProvider("cloudflare");

D("blumm.in", NON_REG, DnsProvider(R53),
  TXT("subdomain-owner-verification", "6efa7ab43ec9dee06ca6bb59b89f7d1c"),
  CNAME("lmf", "frabjous-seahorse-29922c.netlify.app."),
  A("@", "75.2.60.5"),
  CNAME("www", "stunning-sherbet-b753e1.netlify.app.")
)

D("rainclock.live", NON_REG, DnsProvider(R53),
  A("@", "75.2.60.5"),
  CNAME("www", "rainclock.mattcanty.com.")
)

D("cantytech.uk", NON_REG, DnsProvider(R53),
  NS("sites", "ns-1029.awsdns-00.org."),
  NS("sites", "ns-1806.awsdns-33.co.uk."),
  NS("sites", "ns-22.awsdns-02.com."),
  NS("sites", "ns-800.awsdns-36.net."),
  
  A("@", "75.2.60.5"),
  CNAME("www", "cantytech-website.netlify.app."),
  TXT("@", "MS=ms90388191"),
  MX("@", 0, "cantytech-uk.mail.protection.outlook.com."),
  CNAME("autodiscover", "autodiscover.outlook.com."),
  TXT("@", "v=spf1 include:spf.protection.outlook.com -all"),
  A("vpn", "81.137.192.4"),
  AAAA("vpn", "fe80::20a:cdff:fe0b:bf"),
  CNAME("band-org-app", "band-org-app.netlify.app."),
  
  TXT("resend._domainkey.band-org-app", "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDIKYmrAGTzGocwgLagnW2p27rLg+sAw5U0rfY+y3XLc4sggQFD9GkgAVEPM5Uay4GzomErgQrGo5Mo4/05MjqZBua5LIz5Cu7sTk2oLNTlzo8+9s7sPjan6BiclOLTRFSPNmshWcEiiyENAp4rN0PfqPrQDlN4SdxkEwNYcKFyLQIDAQAB"),
  CNAME("rsend.band-org-app", "rsend-euw1.forge.rmta.net."),
  CNAME("send.band-org-app", "send.forge.rmta.net."),
  TXT("_dmarc.band-org-app", "v=DMARC1; p=none;"),
  TXT("subdomain-owner-verification.band-org-app", "46f26a46438d1012b744271e74074682"),

  TXT("resend._domainkey.marginal-vat", "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDbSOcQbdHQGgVLqBAJCpZry/DSxKvLZdYF05scr1in3EVl7EzdEBmrMqq70UEPmJzIqPFdVLci35AXobu8wgTb0WXFMBH3lBW0Igh9q6Aefw3KYDuKKsAyfrsp/kX4GyG00TvEm37SdTRjsT2T2zwe1LDasrw3JP2GGc4hjA/T7QIDAQAB"),
  CNAME("rsend.marginal-vat", "rsend-euw1.forge.rmta.net."),
  CNAME("send.marginal-vat", "send.forge.rmta.net."),
  
  CNAME("lmf", "frabjous-seahorse-29922c.netlify.app."),

  IGNORE("larna-and-joel")
)

D("mattcanty.com", NON_REG, DnsProvider(R53),
    IGNORE("satisfactory"),
    IGNORE("satisfactory-panel"),
    CNAME("_74c9c9acea4e18f3d82d6ed8ba404f2c.satisfactory-panel", "_a81646e4a3bc660e9ce7dda3508dd7e5.jkddzztszm.acm-validations.aws."),
    A("@", "185.199.108.153"),
    A("@", "185.199.109.153"),
    A("@", "185.199.110.153"),
    A("@", "185.199.111.153"),
    CNAME("www", "mattcanty.com."),
    CNAME("c37trtl6ubra6yp4enjsp4tegjqn3lt7._domainkey", "c37trtl6ubra6yp4enjsp4tegjqn3lt7.dkim.amazonses.com."),
    CNAME("debf6om2flnqorv7k5ncutk7yzlutu7t._domainkey", "debf6om2flnqorv7k5ncutk7yzlutu7t.dkim.amazonses.com."),
    CNAME("odcgmdy25sn67hci6ko6xmn5hccsgxvb._domainkey", "odcgmdy25sn67hci6ko6xmn5hccsgxvb.dkim.amazonses.com."),
    TXT("_amazonses", "i0uXmZmm8Ce/k2jwpEv+Y9ZXmxHJkNWz8MBUGsjcCDU="),
    TXT("@", "google-site-verification=qbRypdAcGwptTI43UaQrfDvAEN7-DkALAcnME-5Kwn0"),
    TXT("@", "keybase-site-verification=A7ns5-QzuyAi-fb-B5h2gmgnU9IvT9KNMZH24hksx54"),
    CNAME("blog", "gracious-varahamihira-35ff13.netlify.com."),
    CNAME("_c0e6e8fc4682262e6c452a1b1d43d327", "_2b82288279a845962a0b4c2854d6a418.tljzshvwok.acm-validations.aws."),
    CNAME("bass", "angry-yalow-e2f303.netlify.app."),
    R53_ALIAS("photo", "A", "d2twlpstq44dr.cloudfront.net.", R53_ZONE('Z2FDTNDATAQYW2')),
    CNAME("rainclock", "stirring-bonbon-38127e.netlify.app.")
);

D("controlaltrepeat.net", NON_REG, DnsProvider(R53), DnsProvider(DSP_CLOUDFLARE),
    TXT("@", "google-site-verification=zg0vSqTUbu4DFD2w_wq4KBGk3rt5iGCNH94QAt67oNY"),
    MX("@", 1, "ASPMX.L.GOOGLE.COM."),
    MX("@", 5, "ALT1.ASPMX.L.GOOGLE.COM."),
    MX("@", 5, "ALT2.ASPMX.L.GOOGLE.COM."),
    MX("@", 10, "ALT3.ASPMX.L.GOOGLE.COM."),
    MX("@", 10, "ALT4.ASPMX.L.GOOGLE.COM."),
    MX("send", 10, "feedback-smtp.eu-west-1.amazonses.com."),
    TXT("send", "v=spf1 include:amazonses.com ~all"),
    TXT("resend._domainkey", "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDHJrQSMrXKwi3DzB3JbjxDRqbqS44HifT07fICAJb/OmUEgrSozSir2w0QcS33/s2nmk/SKSXRLbbrrgchBPFm/Ia9amq6JbZbtR/KLOiaFFz0FN0TTEWWPbJTanLpYeS5b0n8DRgn45nL5RrT2EXCk2xDB2x8LIBUkkam4OKz6wIDAQAB"),
    TXT("20240814125127pm._domainkey", "k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC/UhMiB+4qOMGvw+3CVowftnxkL2Sv377vzjaBtuNxbWFT1fmDN5xwDqzzp/mp4GEWyv+aPVnqRPqRkjbE3W3egmsWJkreoMSoKtvHCwqDDaiGgIFtpQXheTMW6Bxp/siltRYAY+xqy+p3KQKbmcwdUTK7uZXrl/bugwW0u08MTwIDAQAB"),
    CNAME("freeagent-mailer", "pm.mtasv.net."),
    A("@", "23.227.38.65"),
    CNAME("www", "shops.myshopify.com."),
    TXT("@", "google-site-verification=C1JMr8GTUmYpUYzppKhqH5ev854aWT3op5aspA9ovvQ"),
    TXT("@", "v=spf1 include:_spf.google.com ~all"),
    TXT("@", "v=DMARC1; p=none; rua=mailto:postmaster@controlaltrepeat.net"),
    CNAME("orvz7hkwc3zmp4k7latumjp2qg4y3guc._domainkey", "orvz7hkwc3zmp4k7latumjp2qg4y3guc.dkim.custom-email-domain.stripe.com."),
    CNAME("lq52ukhxi5r7uumkeayr6six2473kfdj._domainkey", "lq52ukhxi5r7uumkeayr6six2473kfdj.dkim.custom-email-domain.stripe.com."),
    CNAME("6nregyhktjxx34qv55w72zszbkmsaiex._domainkey", "6nregyhktjxx34qv55w72zszbkmsaiex.dkim.custom-email-domain.stripe.com."),
    CNAME("puefeaibaewfejqm4i6ajrhcoyrnqbp3._domainkey", "puefeaibaewfejqm4i6ajrhcoyrnqbp3.dkim.custom-email-domain.stripe.com."),
    CNAME("lveb4wlnjhtjiw3zddfl6svib5mqpgyw._domainkey", "lveb4wlnjhtjiw3zddfl6svib5mqpgyw.dkim.custom-email-domain.stripe.com."),
    CNAME("rmfzhb3soumbxtasa3zasa2rv4atm7ec._domainkey", "rmfzhb3soumbxtasa3zasa2rv4atm7ec.dkim.custom-email-domain.stripe.com."),
    CNAME("bounce", "custom-email-domain.stripe.com."),
    TXT("@", "stripe-verification=4997d4f786aa534f5c07ff109736edb2a723e60d4eddce354359a0582e9462f3"),
    TXT("_dmarc", "v=DMARC1; p=none; rua=mailto:postmaster@controlaltrepeat.net"),
    CNAME("3d", "custom-3d-prints.netlify.app."),
    TXT("_gh-control-alt-repeat-o", "d645a70e7c"),
    TXT("20260213120006pm._domainkey", "k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCZtDPrwUc+pHsLkZsoE3mbaQxj/MdoaVmDFRnLXMisk5+YCCgZD8EidBtBb9NnYPFEz49tDT79CQhxP38cQODvySVhEeE9AB31dylfxEiYS+Py1qUHwA995RCpdxAxU1OWBiG0EpYgOZXYvd7NvACdm9ofrAqzPwLkh7Xn826B5QIDAQAB"),
    CNAME("pm-bounces", "pm.mtasv.net."),
    A("vpn", "217.41.23.138"),
    A("chat", "3.10.95.36"),
    MX("inbound", 10, "inbound-smtp.eu-west-1.amazonaws.com."),
    TXT("_amazonses.inbound", "4GlkKZ7rdNs1A95O520zNLjFokz4WPPU+0ThXUTraww="),
    TXT("subdomain-owner-verification", "f20eb1eb896bdff4d80e401ffbc84461"),
    CNAME("ops", "control-alt-repeat-ops.netlify.app.")
);

D("bassguitarbook.com", NON_REG, DnsProvider(R53),
    A("@", "75.2.60.5"),
    CNAME("www", "graceful-kashata-aea1f7.netlify.app.")
);

D("katybrody.co.uk", NON_REG, DnsProvider(R53),
    R53_ALIAS('@', 'A', 's3-website.eu-west-2.amazonaws.com.', R53_ZONE('Z3GKZC51ZF0DB4')),
    CNAME("www", "katybrody.format.com.")
);

D("cantonite.com", NON_REG, DnsProvider(R53),
    MX("@", 1, "ASPMX.L.GOOGLE.COM."),
    MX("@", 5, "ALT1.ASPMX.L.GOOGLE.COM."),
    MX("@", 5, "ALT2.ASPMX.L.GOOGLE.COM."),
    MX("@", 10, "ALT3.ASPMX.L.GOOGLE.COM."),
    MX("@", 10, "ALT4.ASPMX.L.GOOGLE.COM."),
    MX("@", 15, "cfxvr25twetlbxcl3mj2xlmollggaahxwtf3d5u4kzedtil2v23q.mx-verification.google.com."),    
    TXT("20200208171147pm._domainkey", "k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCvmAV2ogFclJKwuXYVXjIVC/44qkqvMbVlpvzSnKXKa4KSNNkrmcYF4Sc01JjNsDXyymqstismxiMkFQKkxqYQSsGus+LE09lXf0aRD74BxftKFpyu/P9APmMXc95J9YGTC7cTFzw3fakecX2Q1FpFMOlsKYLA2lya4MSBCDBfiQIDAQAB"),
    CNAME("freeagent-mailer", "pm.mtasv.net."),
    A("@", "75.2.60.5"),
    CNAME("www", "cantonitewebsite.netlify.app.")
);

D("raulgame.com", NON_REG, DnsProvider(R53),
  A("@", "75.2.60.5"),
  CNAME("www", "dreamy-keller-bb1d7e.netlify.app.")
);

D("thelabsband.co.uk", NON_REG, DnsProvider(R53),
  A("@", "185.199.108.153"),
  A("@", "185.199.109.153"),
  A("@", "185.199.110.153"),
  A("@", "185.199.111.153"),
  CNAME("www", "Lancaster-Album-Band.github.io.")
);
