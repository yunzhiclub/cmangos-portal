package club.yunzhi.wowserver.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import org.checkerframework.checker.units.qual.Length;
import org.checkerframework.common.value.qual.MinLen;
import org.jetbrains.annotations.NotNull;

import java.util.ArrayList;
import java.util.List;

/**
 * @author kexiaobin
 */
public class UserDto {
    @Data
    public static class SaveRequest {
        @NotNull("name not null")
        private String name;

        @NotNull("username not null")
        private String username;

    }

    @Data
    public static class ChangeStateRequest {
        private Long userId;
    }

    @Data
    public static class UpdatePasswordRequest {
        private String oldPassword;
        private String newPassword;
    }

    @Data
    public static class RegisterRequest {
        @NotBlank
        private String name;

        @NotBlank
        @Size(min = 6, max = 30)
        private String username;

        @NotNull
        @Email
        private String email;

        @NotBlank
        @Size(min = 6, max = 30)
        private String password;

        public RegisterRequest() {
        }
    }

    @Data
    public static class UpdateRequest {
        @NotNull("name not null")
        private String name;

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
