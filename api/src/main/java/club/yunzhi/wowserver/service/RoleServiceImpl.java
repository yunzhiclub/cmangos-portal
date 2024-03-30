package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.repository.RoleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/24
 */
@Service
public class RoleServiceImpl implements RoleService {
    private final RoleRepository roleRepository;

    public RoleServiceImpl(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public List<Role> getAll() {
        return (List<Role>) this.roleRepository.findAll();
    }
}
