package club.yunzhi.wowserver.soap;

import feign.Response;
import feign.codec.Decoder;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import java.io.InputStream;
import java.lang.reflect.Type;

public class SoapResponseDecoder implements Decoder {

    @Override
    public Object decode(Response response, Type type) {
        // 将返回的xml转换为ExecuteCommandResponse
        if (type == ExecuteCommandResponse.class) {
            try (InputStream body = response.body().asInputStream()) {
                // 将 InputStream 转换为 String
                java.util.Scanner scanner = new java.util.Scanner(body, "UTF-8").useDelimiter("\\A");
                String responseBody = scanner.hasNext() ? scanner.next() : "";

                // 打印完整的响应 XML
                System.out.println("===== SOAP 响应 XML =====");
                System.out.println(responseBody);
                System.out.println("=========================");

                // 从字符串重新创建 InputStream 供 XML 解析器使用
                InputStream newBody = new java.io.ByteArrayInputStream(responseBody.getBytes("UTF-8"));

                DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
                factory.setNamespaceAware(true);
                DocumentBuilder builder = factory.newDocumentBuilder();
                Document doc = builder.parse(newBody);

                // 获取所有元素，查找包含 result 标签的节点
                NodeList allNodes = doc.getElementsByTagName("*");
                String result = null;

                for (int i = 0; i < allNodes.getLength(); i++) {
                    Node node = allNodes.item(i);
                    if ("result".equals(node.getLocalName()) || "result".equals(node.getNodeName())) {
                        result = node.getTextContent();
                        break;
                    }
                }

                if (result != null) {
                    // 处理可能存在的 HTML 实体
                    result = result.replace("&#xD;", "\r").replace("&#xA;", "\n");

                    ExecuteCommandResponse cmdResponse = new ExecuteCommandResponse();
                    cmdResponse.setResult(result);
                    return cmdResponse;
                } else {
                    // 如果找不到 result 节点，返回整个响应体
                    ExecuteCommandResponse cmdResponse = new ExecuteCommandResponse();
                    cmdResponse.setResult(responseBody);
                    return cmdResponse;
                }
            } catch (Exception e) {
                throw new RuntimeException("Failed to decode SOAP response", e);
            }
        }
        return null;
    }
}