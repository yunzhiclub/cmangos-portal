package club.yunzhi.wowserver.soap;

import jakarta.xml.bind.annotation.*;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"result"})
@XmlRootElement(name = "executeCommandResponse", namespace = "urn:MaNGOS")
public class ExecuteCommandResponse {

    @XmlElement(name = "result", namespace = "urn:MaNGOS", required = true)
    private String result;

    public ExecuteCommandResponse() {}

    public String getResult() {
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }
}
