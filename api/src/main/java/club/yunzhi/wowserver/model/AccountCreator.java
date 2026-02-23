package club.yunzhi.wowserver.model;

import java.math.BigInteger;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.security.Security;
import org.bouncycastle.jce.provider.BouncyCastleProvider;

public class AccountCreator {

    static {
        // 注册Bouncy Castle安全提供者
        Security.addProvider(new BouncyCastleProvider());
    }

    /**
     * 生成SRP6所需的用户名Hash (g = 7 mod N)
     */
    public static byte[] calculateUserHash(String username, String password, byte[] salt) {
        try {
            // 1. 用户名转为大写
            String userUpper = username.toUpperCase();
            // 2. 密码转为大写
            String passUpper = password.toUpperCase();

            // 3. 拼接用户名和密码: "USER:PASSWORD"
            String userPass = userUpper + ":" + passUpper;

            // 4. 第一次SHA1
            MessageDigest sha1 = MessageDigest.getInstance("SHA-1");
            byte[] hash1 = sha1.digest(userPass.getBytes("UTF-8"));

            // 5. 拼接盐值和第一次哈希: salt + hash1
            byte[] combined = new byte[salt.length + hash1.length];
            System.arraycopy(salt, 0, combined, 0, salt.length);
            System.arraycopy(hash1, 0, combined, salt.length, hash1.length);

            // 6. 第二次SHA1，得到最终的用户哈希x
            return sha1.digest(combined);
        } catch (Exception e) {
            throw new RuntimeException("计算用户哈希失败", e);
        }
    }

    /**
     * 生成account表所需的 v 和 s
     * @param username 用户名
     * @param password 密码
     * @return 返回包含s和v的对象
     */
    public static AccountData createAccountData(String username, String password) {
        try {
            // 固定参数 (CMaNGOS SRP6标准)
            BigInteger N = new BigInteger("894B645E89E1535BBDAD5B8B290650530801B18EBFBF5E8FAB3C82872A3E9BB7", 16);
            BigInteger g = BigInteger.valueOf(7);

            // 1. 生成随机盐值 (s) - 32字节
            SecureRandom random = new SecureRandom();
            byte[] saltBytes = new byte[32];
            random.nextBytes(saltBytes);

            // 2. 计算用户哈希 x (使用用户名、密码和盐值)
            byte[] xBytes = calculateUserHash(username, password, saltBytes);
            BigInteger x = new BigInteger(1, xBytes);

            // 3. 计算验证器 v = g^x % N
            BigInteger v = g.modPow(x, N);

            // 4. 转换为十六进制字符串
            String sHex = bytesToHex(saltBytes);
            String vHex = v.toString(16).toUpperCase();

            return new AccountData(username, sHex, vHex);

        } catch (Exception e) {
            throw new RuntimeException("生成账号数据失败", e);
        }
    }

    /** 字节数组转十六进制 */
    private static String bytesToHex(byte[] bytes) {
        StringBuilder result = new StringBuilder();
        for (byte b : bytes) {
            result.append(String.format("%02X", b));
        }
        return result.toString();
    }

    /** 存储结果的简单POJO */
    public static class AccountData {
        public final String username;
        public final String s;  // 十六进制盐值
        public final String v;  // 十六进制验证器

        public AccountData(String username, String s, String v) {
            this.username = username;
            this.s = s;
            this.v = v;
        }

    }
}