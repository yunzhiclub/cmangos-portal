package club.yunzhi.wowserver.soap;

import club.yunzhi.wowserver.service.MangosSoapClient;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class MangosSoapClientBuilderTest {

//    @Test
    void build() {
        try {
            MangosSoapClient client = MangosSoapClientBuilder.build("192.168.10.103", 7878);
            System.out.println(client.serverInfo());
            System.out.println(client.onlinelist());
            client.setPassword("panjie", "yunzhi");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}