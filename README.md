# VBDrive Analyzer

Декстопное приложение для работы со стендом проверки электроприводов VBDrive.
---

![Главное окно VBDrive Wizard](pictures/screenshot.png)

## Установка на Ubuntu 24.04

Приложение распространяется в виде `.deb`-пакета, собранного под Ubuntu 24.04 LTS (Qt 6.4).
Скачайте `vbdriveanalyzer_<версия>_amd64.deb` со страницы
[Releases](https://github.com/VBCores/VBDriveAnalyzer/releases) и установите:

```bash
sudo apt install ./vbdriveanalyzer_<версия>_amd64.deb
```

Приложение появится в меню под именем **VBDrive Analyzer**, из терминала запускается командой
`VBDriveAnalyzer`. Обновление — та же команда с `.deb` новой версии, удаление —
`sudo apt remove vbdriveanalyzer`.

При установке пакет выдаёт бинарнику право `CAP_SYS_NICE` (`setcap`): тестовые циклы 1 кГц
работают с приоритетом реального времени (SCHED_FIFO), иначе в записях появляются пропуски
в несколько миллисекунд. Проверить: `getcap /usr/bin/VBDriveAnalyzer`.

Настройки (`~/.config/Voltbro/VBDriveAnalyzer/`) и результаты испытаний
(`~/.local/share/Voltbro/VBDriveAnalyzer/recent_tests/`) при удалении пакета сохраняются.

## Сборка из исходников

```bash
sudo apt install build-essential cmake ninja-build pipx \
    qt6-base-dev qt6-svg-dev qt6-tools-dev qt6-tools-dev-tools qt6-l10n-tools \
    libyaml-cpp-dev libgl1-mesa-dev dpkg-dev
pipx install nunavut==2.3.1 && pipx ensurepath

cmake -S . -B build/release -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build/release
./build/release/VBDriveAnalyzer
```

Сборка `.deb` (с `-DVBDRIVEANALYZER_DEV_PATHS=OFF`, чтобы установленный бинарник не ссылался на
дерево исходников):

```bash
cmake -S . -B build/pkg -G Ninja -DCMAKE_BUILD_TYPE=Release -DVBDRIVEANALYZER_DEV_PATHS=OFF
cmake --build build/pkg
cpack --config build/pkg/CPackConfig.cmake -B build/pkg
```

## Выпуск релиза

Workflow [`.github/workflows/deb.yml`](.github/workflows/deb.yml) собирает пакет на чистой
Ubuntu 24.04, устанавливает его и проверяет запуск. При пуше тега `v*` готовый `.deb`
прикладывается к GitHub Release; вручную запускается через **Actions → Debian package → Run
workflow** (пакет будет в артефактах сборки).

1. Поднимите версию в `project(VBDriveAnalyzer VERSION ...)` в `CMakeLists.txt`, закоммитьте и
   запушьте.
2. Поставьте на этот коммит тег с той же версией:

   ```bash
   git tag -a v0.0.2 -m "VBDriveAnalyzer 0.0.2"
   git push origin v0.0.2
   ```
