package club.yunzhi.wowserver;

import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/6
 */
public class Utils {

    public static String removeExtension(String filename) {
        // 检查空值
        if (filename == null) {
            return null;
        }

        // 查找最后一个分隔符（Unix或Windows）
        int separatorIndex = Math.max(filename.lastIndexOf('/'), filename.lastIndexOf('\\'));

        // 查找最后一个点（扩展名分隔符）
        int extensionIndex = filename.lastIndexOf('.');

        // 如果没有找到扩展名分隔符，或者它在最后一个路径分隔符之前（这意味着它是一个目录中的点，而不是扩展名分隔符），则返回原始文件名
        if (extensionIndex == -1 || extensionIndex < separatorIndex) {
            return filename;
        }

        // 返回最后一个点之前的部分
        return filename.substring(0, extensionIndex);
    }

    public static String timestampToString(long timestamp, String format) {
        SimpleDateFormat sf = new SimpleDateFormat(format);
        Date date = new Date(timestamp);
        return sf.format(date);
    }

    public static String timestampToString(long timestamp) {
        return timestampToString(timestamp, "yyyy-MM-dd HH:mm");
    }
}
