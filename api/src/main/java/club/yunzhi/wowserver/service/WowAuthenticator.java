package club.yunzhi.wowserver.service;

import org.apache.commons.codec.digest.DigestUtils;

import java.math.BigInteger;
import java.nio.ByteBuffer;
import java.security.SecureRandom;

/**
 * wow对应的认证算法
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 * https://github.com/TrinityCore/TrinityCore/issues/25157
 * https://trinitycore.info/database/335/auth/account
 */
public class WowAuthenticator {
    public static byte[] calculateVerifier(String username, String password, byte[] salt) {
        // 将用户名和密码转换为大写，然后计算SHA1
        String userPass = username.toUpperCase() + ":" + password.toUpperCase();
        byte[] h1 = DigestUtils.sha1(userPass);

        // 计算h2 = SHA1(salt || h1)
        ByteBuffer buffer = ByteBuffer.allocate(salt.length + h1.length);
        buffer.put(salt);
        buffer.put(h1);
        byte[] h2 = DigestUtils.sha1(buffer.array());

        // 将h2视为小端序的整数
        BigInteger h2Int = new BigInteger(1, reverseBytes(h2));

        // 计算(g ^ h2) % N
        BigInteger g = BigInteger.valueOf(7);
        BigInteger N = new BigInteger("894B645E89E1535BBDAD5B8B290650530801B18EBFBF5E8FAB3C82872A3E9BB7", 16);
        BigInteger verifier = g.modPow(h2Int, N);

        return reverseBytes(verifier.toByteArray());
    }

    private static byte[] reverseBytes(byte[] data) {
        byte[] reversed = new byte[data.length];
        for (int i = 0; i < data.length; i++) {
            reversed[i] = data[data.length - 1 - i];
        }
        return reversed;
    }

    // 将BigInteger转换回小端序的byte数组
    public static byte[] bigIntegerToLittleEndianByteArray(BigInteger value) {
        byte[] bytes = value.toByteArray();
        if (bytes[0] == 0) {
            byte[] tmp = new byte[bytes.length - 1];
            System.arraycopy(bytes, 1, tmp, 0, tmp.length);
            bytes = tmp;
        }
        return reverseBytes(bytes);
    }

    /**
     * 生成32位的随机盐
     * @return
     */
    public static byte[] generateSalt() {
        int length = 32;
        SecureRandom random = new SecureRandom();
        byte[] salt = new byte[length];
        random.nextBytes(salt);
        return salt;
    }
}
