package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
public interface AccountService {

    Account save(AccountDto.SaveRequest request);
}
