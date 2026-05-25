# 像素素材、远程攻击与二连跳修正设计

## 背景

当前 demo 已经加入了程序生成的卡通纹理、技能系统、远程妖怪和弹丸，但表现仍然过于临时：角色、妖怪、背景和技能特效主要依赖几何图形组合，缺少真正游戏素材的完成度。远程妖怪弹丸还带有固定向上的 Y 速度，看起来不是水平瞄准玩家。玩家也缺少横版动作游戏常见的二连跳。

本轮目标是纠正这些基础体验问题，让 demo 更像一个可继续打磨的横版像素动作游戏。

## 素材来源策略

优先使用合法免费素材模板，不直接抓取商业游戏或不明授权图片。

首选来源：

- Kenney Pixel Platformer，CC0 1.0 Universal，包含平台 tiles、角色、敌人、HUD 元素，适合本项目的像素风方向。
- OpenGameArt 上的 Kenney Pixel Platformer 镜像，同样标注 CC0。
- 如下载失败，保底使用项目内生成的像素模板，但不再使用大圆形、三角形作为主要角色或技能表现。

项目中新增 `public/assets/credits.md`，记录素材名称、作者、来源 URL 和 license。即使 CC0 不强制署名，也保留来源记录，方便后续维护。

参考来源：

- Kenney Pixel Platformer: https://kenney-assets.itch.io/pixel-platformer
- Kenney Platformer Art Pixel: https://kenney.nl/assets/platformer-art-pixel
- OpenGameArt Pixel Platformer: https://opengameart.org/content/pixel-platformer-0

## 视觉修正

新增素材目录：

```text
public/assets/
  credits.md
  pixel-platformer/
```

如果成功下载并解压 Kenney Pixel Platformer：

- 背景和地面优先使用 tiles 或 tilesheet 中的像素平台素材。
- 玩家、近战怪、远程怪、Boss 使用素材包中的角色/敌人图块，或从 tilesheet 中裁切成语义化纹理。
- 弹丸、斩击、气浪等如果素材包中没有完全匹配的动作特效，则使用本地像素风小图标模板补齐。

如果素材包下载受限：

- `TextureFactory` 改为像素模板绘制风格：用低分辨率格子、硬边矩形、有限调色板和像素轮廓来绘制，而不是圆形/三角形。
- 技能特效改为像素棍影、横向斩击条、上挑像素气浪、命中爆点，不使用纯几何符号表达。

## 远程攻击修正

远程怪弹丸应水平朝玩家发射。

规则：

- 弹丸方向根据玩家与远程怪的 X 坐标决定。
- 默认 `velocityY = 0`。
- 弹丸出生点略高于远程怪中心，但移动轨迹保持水平。
- 如果未来要做抛物线或追踪弹，需要作为独立技能类型，不混进当前远程怪基础攻击。

本轮验收标准：

- 远程怪在玩家左侧时向左发射。
- 远程怪在玩家右侧时向右发射。
- 弹丸不会固定向上飘。

## 二连跳

玩家支持二连跳。

规则：

- 玩家落地时跳跃次数重置为 2。
- 按跳跃键时，如果剩余次数大于 0，则执行跳跃并扣 1 次。
- 地面起跳和空中第二跳使用同一个按键 `K` 或方向上键。
- 第二跳可以略弱于第一跳，也可以先使用相同速度；本轮优先使用相同速度，保证手感明确。
- 为避免长按跳跃连续消耗两次，跳跃触发应基于“本帧按下”或内部防抖，而不是按键持续按住。

## 技能表现修正

技能仍保持当前按键：

- `J` 普攻三段。
- `U` 突进横扫。
- `I` 上挑气浪。
- `L` 闪避。

表现要求：

- 普攻：横向像素棍影或斩击条，三段长度和颜色略有差异。
- 技能 1：角色前冲，出现横向长斩击和残影。
- 技能 2：前方上挑气浪，用竖向像素能量柱或上升斩击表现，但避免大三角形。
- 闪避：像素残影，不只是半透明圆角矩形。
- 命中：小型像素爆点。

## 架构调整

新增或修改：

```text
public/assets/credits.md
src/game/assets/AssetLoader.ts
src/game/assets/TextureFactory.ts
src/game/actors/Player.ts
src/game/scenes/PreloadScene.ts
src/game/scenes/GameScene.ts
tests/actors/JumpState.test.ts
tests/combat/Projectile.test.ts
```

`AssetLoader` 负责：

- 判断外部像素素材是否存在。
- 注册素材路径或回退到 `TextureFactory`。
- 不把素材选择逻辑散落在场景中。

`TextureFactory` 负责：

- 外部素材缺失时生成像素模板。
- 生成技能特效和弹丸特效的像素风 fallback。

`Player` 负责：

- 管理二连跳计数。
- 只在跳跃按下瞬间消耗跳跃次数。

## 测试策略

自动测试：

- 新增纯逻辑 `JumpState` 或等价工具，测试落地重置、第一次跳、第二次跳、第三次拒绝。
- 更新 `Projectile` 测试，确保基础远程弹丸水平移动。
- 保持 `SkillSystem`、`DamageSystem`、`LevelDirector` 测试通过。

手动验收：

- 游戏画面不再以几何图形为主。
- 背景和平台具有像素素材风格。
- 玩家、小怪、远程怪、Boss 比当前版本更像 sprite。
- 远程怪弹丸水平朝玩家移动。
- 玩家可以二连跳，第三次空中跳跃不会触发。
- `npm.cmd test` 通过。
- `npm.cmd run build` 通过。

## 风险与控制

- 外部素材下载可能受网络或站点限制影响。若下载失败，使用本地像素模板 fallback，不中断本轮交付。
- 素材包中的角色/敌人可能不完全符合西游题材。本轮优先解决“潦草几何图形”问题，西游化外观留到下一轮定制。
- Phaser 裁切 tilesheet 需要知道具体文件结构。实现时先用 separate PNG；如果文件结构不稳定，则回退到生成纹理。
