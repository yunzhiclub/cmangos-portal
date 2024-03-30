package club.yunzhi.wowserver.dto;

import lombok.Data;
import org.jetbrains.annotations.NotNull;

import java.util.ArrayList;
import java.util.List;

/**
 * @author kexiaobin
 */
public class AccountDto {
    @Data
    public static class SaveRequest {
        @NotNull("name not null")
        private String name;

        @NotNull("username not null")
        private String username;

        @NotNull("wechatNum not null")
        private String wechatNum;
    }

    @Data
    public static class ChangeStateRequest {
        private Long accountId;
    }

    @Data
    public static class UpdatePasswordRequest {
        private String oldPassword;
        private String newPassword;
    }

    @Data
    public static class UpdateRequest {
        @NotNull("name not null")
        private String name;

        @NotNull("wechatNum not null")
        private String wechatNum;

        private List<IdDto<Long>> roles = new ArrayList<>();
    }

    @Data
    public static class ResetPasswordResponse {
        String message;

        public ResetPasswordResponse(String message) {
            this.message = message;
        }
    }
}
