package club.yunzhi.wowserver.dto;

import lombok.Data;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
public class AccountDto {
    @Data
    public static class SaveRequest {
        private String username;
        private String password;
    }
}
