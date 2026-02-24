package club.yunzhi.wowserver.soap;

import feign.RequestTemplate;
import feign.codec.Encoder;
import java.lang.reflect.Type;
import java.nio.charset.StandardCharsets;

public class SoapCommandEncoder implements Encoder {

    @Override
    public void encode(Object object, Type bodyType, RequestTemplate template) {
        // 将请求的字符串转换为xml格式
        if (object instanceof String) {
            String command = (String) object;

            // 构建SOAP XML
            String soapXml = String.format(
                    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>" +
                            "<SOAP-ENV:Envelope xmlns:SOAP-ENV=\"http://schemas.xmlsoap.org/soap/envelope/\">" +
                            "<SOAP-ENV:Body>" +
                            "<executeCommand xmlns=\"urn:MaNGOS\">" +
                            "<command>%s</command>" +
                            "</executeCommand>" +
                            "</SOAP-ENV:Body>" +
                            "</SOAP-ENV:Envelope>",
                    escapeXml(command)
            );

            template.body(soapXml.getBytes(StandardCharsets.UTF_8), StandardCharsets.UTF_8);
        }
    }

    /**
     * 转义XML特殊字符
     */
    private String escapeXml(String text) {
        if (text == null) return "";
        return text.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&apos;");
    }
}
