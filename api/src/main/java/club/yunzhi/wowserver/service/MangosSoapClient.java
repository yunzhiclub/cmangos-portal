package club.yunzhi.wowserver.service;


import club.yunzhi.wowserver.soap.ExecuteCommandResponse;
import feign.Headers;
import feign.RequestLine;

/**
 *   MangosSoapClient 客户端，参考 mangos表中的command命令
 */
public interface MangosSoapClient {

    @RequestLine("POST /")
    @Headers({
            "Content-Type: text/xml;charset=UTF-8",
            "SOAPAction: \"executeCommand\"",
            "Authorization: Basic YWRtaW5pc3RyYXRvcjphZG1pbmlzdHJhdG9y"
    })
    ExecuteCommandResponse executeCommand(String command);

    // 账号管理
    default String createAccount(String username, String password) {
        return executeCommand("account create " + username + " " + password).getResult();
    }

    default String deleteAccount(String username) {
        return executeCommand("account delete " + username).getResult();
    }

    default String setGMLevel(String username, int level, int realmId) {
        return executeCommand("account set gmlevel " + username + " " + level + " " + realmId).getResult();
    }

    default void setPassword(String username, String newPassword) {
        try {
            executeCommand("account set password " + username + " " + newPassword + " " + newPassword);
        } catch (Exception ignored) {
        }
    }

    // 封禁管理
    default String banAccount(String username, String duration, String reason) {
        return executeCommand("ban account " + username + " " + duration + " " + reason).getResult();
    }

    default String unbanAccount(String username) {
        return executeCommand("unban account " + username).getResult();
    }

    default String banIp(String ip, String duration, String reason) {
        return executeCommand("ban ip " + ip + " " + duration + " " + reason).getResult();
    }

    default String banCharacter(String charname, String duration, String reason) {
        return executeCommand("ban character " + charname + " " + duration + " " + reason).getResult();
    }

    // 角色管理
    default String deleteCharacter(String charname) {
        return executeCommand("character delete " + charname).getResult();
    }

    default String renameCharacter(String charname) {
        return executeCommand("character rename " + charname).getResult();
    }

    default String customizeCharacter(String charname) {
        return executeCommand("character customize " + charname).getResult();
    }

    default String setCharacterLevel(String charname, int level) {
        return executeCommand("character level " + charname + " " + level).getResult();
    }

    // 服务器管理
    default String serverInfo() {
        return executeCommand("server info").getResult();
    }

    default String serverStatus() {
        return executeCommand("server status").getResult();
    }

    default String onlinelist() {
        return executeCommand("account onlinelist").getResult();
    }

    default String shutdownServer(int delay) {
        return executeCommand("server shutdown " + delay).getResult();
    }

    default String setMOTD(String message) {
        return executeCommand("server set motd " + message).getResult();
    }

    // 玩家管理
    default String kickPlayer(String charname) {
        return executeCommand("kick " + charname).getResult();
    }

    default String mutePlayer(String charname, String duration, String reason) {
        return executeCommand("mute " + charname + " " + duration + " " + reason).getResult();
    }

    default String freezePlayer(String charname) {
        return executeCommand("freeze " + charname).getResult();
    }

    default String summonPlayer(String charname) {
        return executeCommand("summon " + charname).getResult();
    }

    // 调试和重载
    default String reloadConfig() {
        return executeCommand("reload config").getResult();
    }

    default String reloadTable(String table) {
        return executeCommand("reload " + table).getResult();
    }
}