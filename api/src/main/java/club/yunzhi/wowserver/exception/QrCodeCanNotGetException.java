package club.yunzhi.wowserver.exception;

/**
 * 未能成功获取二维码异常
 * @author panjie 3792535@qq.com
 */
public class QrCodeCanNotGetException extends Exception {
    public QrCodeCanNotGetException(String message) {
        super(message);
    }
}
