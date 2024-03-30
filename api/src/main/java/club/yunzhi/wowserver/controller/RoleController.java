package club.yunzhi.wowserver.controller;

import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.service.RoleService;
import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/24
 */
@RestController
@RequestMapping("role")
public class RoleController {
    private final RoleService roleService;

    public RoleController(RoleService roleService) {
        this.roleService = roleService;
    }

    @GetMapping
    @JsonView(GetAllView.class)
    List<Role> getAll() {
        return this.roleService.getAll();
    }

    private interface GetAllView {
    }
}

