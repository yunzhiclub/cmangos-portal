package club.yunzhi.wowserver.exception;

/**
 * 认证用户类型不支持。比如使用普通的web用户获取client端的资源
 *
 * @author panjie 3792535@qq.com
 * @date 2023/9/17
 */
public class AuthUserTypeNotSupportException extends RuntimeException {
    public AuthUserTypeNotSupportException() {
        super();
    }

    public AuthUserTypeNotSupportException(String message) {
        super(message);
    }
}
