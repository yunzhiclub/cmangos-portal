package club.yunzhi.wowserver.controller;
import club.yunzhi.wowserver.entity.Config;
import club.yunzhi.wowserver.service.ConfigService;
import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("settings")
public class configController {

    private final ConfigService configService;

    public configController(ConfigService configService) {
        this.configService = configService;
    }

    @GetMapping("page")
    @JsonView(PageView.class)
    public Page<Config> page(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                                     Pageable pageable) {
        return this.configService.page(pageable);
    }

    private interface PageView {
    }
}
