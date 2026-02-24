package club.yunzhi.wowserver.soap;

import club.yunzhi.wowserver.service.MangosSoapClient;
import feign.Feign;
import feign.Logger;
import feign.slf4j.Slf4jLogger;

public class MangosSoapClientBuilder {

    public static MangosSoapClient build(String soapUrl) {
        return Feign.builder()
                .encoder(new SoapCommandEncoder())
                .decoder(new SoapResponseDecoder())
                .logger(new Slf4jLogger(MangosSoapClient.class))
                .logLevel(Logger.Level.FULL)
                .target(MangosSoapClient.class, soapUrl);
    }

    public static MangosSoapClient build(String host, int port) {
        String soapUrl = String.format("http://%s:%d/", host, port);
        return build(soapUrl);
    }

}