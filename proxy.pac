function FindProxyForURL(url, host) {
    // 🌐 سينمانا
    if (dnsDomainIs(host, "cinemana.shabakaty.com") ||
        shExpMatch(host, "*.cinemana.shabakaty.com"))
        return "PROXY 185.199.229.156:8080";

    // 🌐 شير (Shabakaty Share)
    if (dnsDomainIs(host, "share.shabakaty.com") ||
        shExpMatch(host, "*.share.shabakaty.com"))
        return "PROXY 185.199.228.153:8080";

    // 🌐 ستور (Shabakaty Store)
    if (dnsDomainIs(host, "store.shabakaty.com") ||
        shExpMatch(host, "*.store.shabakaty.com"))
        return "PROXY 185.199.227.133:8080";

    // باقي المواقع تفتح مباشر
    return "DIRECT";
}
