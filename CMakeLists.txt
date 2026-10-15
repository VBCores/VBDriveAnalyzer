cmake_minimum_required(VERSION 3.16)

# The single definition of the application version: configure_file() turns it into
# version.h, which is what verLbl shows. Never hard-code it in the sources.

# Publishing a release on GitHub (.github/workflows/deb.yml attaches the .deb to it):
# 1. Bump the version below: project(VBDriveAnalyzer VERSION 0.0.2 ...)
#    git commit -am "release: 0.0.1"
#    git push origin main
# 2. Tag that commit with the same version:
#    git tag -a v0.0.1 -m "VBDriveAnalyzer 0.0.1"
#    git push origin v0.0.1
project(VBDriveAnalyzer VERSION 0.1.0 LANGUAGES C CXX)
 
set(CMAKE_AUTOUIC ON)
set(CMAKE_AUTOMOC ON)
set(CMAKE_AUTORCC ON)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Qt 6 only: the application needs qt_add_translations() for runtime language
# switching, which Qt 5 does not provide. PrintSupport is a QCustomPlot dependency;
# Concurrent runs the analysis and file writing of a finished test off the GUI thread.
find_package(Qt6 6.4 REQUIRED COMPONENTS Widgets Network PrintSupport Concurrent LinguistTools)
# SVG export of plots only; without the module the save dialog reports that SVG is
# unavailable instead of the build failing (Ubuntu package: qt6-svg-dev).
find_package(Qt6 6.4 QUIET OPTIONAL_COMPONENTS Svg)

find_package(yaml-cpp REQUIRED)
find_package(Threads REQUIRED)

configure_file(version.h.in version.h @ONLY)

# libcxxcanard bundles libcanard + o1heap and exports the Nunavut templates that
# cyphal_types.cmake needs, so it must be added before cyphal_add_dsdl_types().
set(LIBCXXCANARD_POSITION_INDEPENDENT_CODE ON CACHE BOOL "" FORCE)
add_subdirectory(third_party/libcxxcanard)
include(${CMAKE_CURRENT_SOURCE_DIR}/third_party/cyphal_types/cyphal_types.cmake)

set(TS_FILES
    translations/VBDriveAnalyzer_en_US.ts
    translations/VBDriveAnalyzer_ru_RU.ts
    translations/VBDriveAnalyzer_zh_CN.ts
)

set(PROJECT_SOURCES
    main.cpp
    app_types.h

    mainwindow.cpp
    mainwindow.h
    mainwindow.ui

    savefiledialog.cpp
    savefiledialog.h
    savefiledialog.ui

    analysis/bandwidth_analysis.cpp
    analysis/bandwidth_analysis.h
    analysis/freq_resp_analysis.cpp
    analysis/freq_resp_analysis.h
    analysis/get_kt_analysis.cpp
    analysis/get_kt_analysis.h
    analysis/performance_analysis.cpp
    analysis/performance_analysis.h
    analysis/transient_analysis.cpp
    analysis/transient_analysis.h
    analysis/torque_deviation_analysis.cpp
    analysis/torque_deviation_analysis.h
    analysis/traj_resp_analysis.cpp
    analysis/traj_resp_analysis.h
    analysis/window_mean.h

    control/bandwidth.cpp
    control/bandwidth.h
    control/cycle_timing.cpp
    control/cycle_timing.h
    control/freq_response.cpp
    control/freq_response.h
    control/freq_response_session.cpp
    control/freq_response_session.h
    control/freq_response_worker.cpp
    control/freq_response_worker.h
    control/get_kt.cpp
    control/get_kt.h
    control/get_kt_session.cpp
    control/get_kt_session.h
    control/get_kt_worker.cpp
    control/get_kt_worker.h
    control/live_test_session.cpp
    control/live_test_session.h
    control/performance.cpp
    control/performance.h
    control/performance_session.cpp
    control/performance_session.h
    control/performance_worker.cpp
    control/performance_worker.h
    control/register_test_session.cpp
    control/register_test_session.h
    control/safety_monitor.cpp
    control/safety_monitor.h
    control/test_recording.cpp
    control/test_recording.h
    control/torque_deviation.cpp
    control/torque_deviation.h
    control/torque_deviation_session.cpp
    control/torque_deviation_session.h
    control/torque_deviation_worker.cpp
    control/torque_deviation_worker.h
    control/traj_response.cpp
    control/traj_response.h
    control/traj_response_session.cpp
    control/traj_response_session.h
    control/traj_response_worker.cpp
    control/traj_response_worker.h
    control/trajectory.cpp
    control/trajectory.h
    control/trajectory_worker.cpp
    control/trajectory_worker.h

    core/drive_registers.h
    core/register_value.h
    core/units.h

    storage/bandwidth_files.cpp
    storage/bandwidth_files.h
    storage/csv_reader.cpp
    storage/csv_reader.h
    storage/freq_resp_files.cpp
    storage/freq_resp_files.h
    storage/get_kt_files.cpp
    storage/get_kt_files.h
    storage/performance_files.cpp
    storage/performance_files.h
    storage/params_writer.cpp
    storage/params_writer.h
    storage/test_index.cpp
    storage/test_index.h
    storage/test_params.cpp
    storage/test_params.h
    storage/test_storage.cpp
    storage/test_storage.h
    storage/torque_deviation_files.cpp
    storage/torque_deviation_files.h
    storage/traj_resp_files.cpp
    storage/traj_resp_files.h

    transport/bench_link.cpp
    transport/bench_link.h
    transport/can_interface_list.cpp
    transport/can_interface_list.h
    transport/cyphal_bridge.cpp
    transport/cyphal_bridge.h
    transport/drive_link.cpp
    transport/drive_link.h

    ui/compare_controller.cpp
    ui/compare_controller.h
    ui/config_manager.cpp
    ui/config_manager.h
    ui/language_manager.cpp
    ui/language_manager.h
    ui/live_plot_controller.cpp
    ui/live_plot_controller.h
    ui/metric_names.cpp
    ui/metric_names.h
    ui/plot_crosshair.cpp
    ui/plot_crosshair.h
    ui/plot_export.cpp
    ui/plot_export.h
    ui/plot_legend_toggle.cpp
    ui/plot_legend_toggle.h
    ui/plot_measurement.cpp
    ui/plot_measurement.h
    ui/plot_pan.cpp
    ui/plot_pan.h
    ui/preferences_dialog.cpp
    ui/preferences_dialog.h
    ui/preferences_dialog.ui
    ui/register_panel.cpp
    ui/register_panel.h
    ui/resizable_columns.cpp
    ui/resizable_columns.h
    ui/restore_label.cpp
    ui/restore_label.h
    ui/vertical_scroll_area.cpp
    ui/vertical_scroll_area.h
    ui/result_plot_controller.cpp
    ui/result_plot_controller.h
    ui/results_card_controller.cpp
    ui/results_card_controller.h
    ui/test_result_view.cpp
    ui/test_result_view.h
    ui/bandwidth_view.cpp
    ui/bandwidth_view.h
    ui/freq_resp_view.cpp
    ui/freq_resp_view.h
    ui/get_kt_view.cpp
    ui/get_kt_view.h
    ui/performance_view.cpp
    ui/performance_view.h
    ui/perf_preview.cpp
    ui/perf_preview.h
    ui/torque_deviation_view.cpp
    ui/torque_deviation_view.h
    ui/traj_resp_view.cpp
    ui/traj_resp_view.h
    ui/transient_loader.cpp
    ui/transient_loader.h
    ui/signal_preview.cpp
    ui/signal_preview.h
    ui/spinbox_setup.cpp
    ui/spinbox_setup.h
    ui/theme_manager.cpp
    ui/theme_manager.h
    ui/translation_controller.cpp
    ui/translation_controller.h

    # QCustomPlot ships as two files and is compiled straight into the target, so
    # AUTOMOC handles it and there is no separate library or ABI to match.
    third_party/qcustomplot/qcustomplot.cpp
    third_party/qcustomplot/qcustomplot.h

    icons.qrc
)

qt_add_executable(VBDriveAnalyzer MANUAL_FINALIZATION ${PROJECT_SOURCES})

target_include_directories(VBDriveAnalyzer PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}
    ${CMAKE_CURRENT_BINARY_DIR}          # version.h
    ${CMAKE_CURRENT_SOURCE_DIR}/third_party/qcustomplot
    ${CMAKE_CURRENT_SOURCE_DIR}/third_party/libcxxcanard
    ${CMAKE_CURRENT_SOURCE_DIR}/third_party/libcxxcanard/libs
)

cyphal_add_dsdl_types(VBDriveAnalyzer
    TYPE_REPOS
        ${CMAKE_CURRENT_SOURCE_DIR}/third_party/cyphal_types/public_regulated_data_types
        ${CMAKE_CURRENT_SOURCE_DIR}/third_party/cyphal_types/voltbro_types
)

# ON for development builds so recent_tests and config.yaml resolve from the source
# tree; OFF when packaging, so an installed binary never prefers a stale checkout.
option(VBDRIVEANALYZER_DEV_PATHS "Look up recent_tests and config in the source tree" ON)
if(VBDRIVEANALYZER_DEV_PATHS)
    target_compile_definitions(VBDriveAnalyzer PRIVATE
        VBDRIVEANALYZER_SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}"
    )
endif()

target_link_libraries(VBDriveAnalyzer PRIVATE
    Qt6::Widgets
    Qt6::Network
    Qt6::PrintSupport
    Qt6::Concurrent
    libcxxcanard
    yaml-cpp
    Threads::Threads
)

if(TARGET Qt6::Svg)
    target_link_libraries(VBDriveAnalyzer PRIVATE Qt6::Svg)
    target_compile_definitions(VBDriveAnalyzer PRIVATE VBDA_HAVE_SVG)
endif()

# en_US is the source language and stays in the list so lupdate keeps it in sync;
# the .qm files are embedded under :/i18n and loaded by TranslationController.
qt_add_translations(VBDriveAnalyzer
    SOURCE_TARGETS VBDriveAnalyzer
    TS_FILES ${TS_FILES}
    RESOURCE_PREFIX "/i18n"
)

include(GNUInstallDirs)
# Debian policy expects 0755 directories; otherwise the build umask leaks into the package.
set(CMAKE_INSTALL_DEFAULT_DIRECTORY_PERMISSIONS
    OWNER_READ OWNER_WRITE OWNER_EXECUTE GROUP_READ GROUP_EXECUTE WORLD_READ WORLD_EXECUTE)
install(TARGETS VBDriveAnalyzer RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
# GNOME/KDE take the dock and launcher icon from the .desktop entry matched by the
# window's app id (see setDesktopFileName in main.cpp), not from setWindowIcon.
if(UNIX AND NOT APPLE)
    install(FILES VBDriveAnalyzer.desktop DESTINATION ${CMAKE_INSTALL_DATADIR}/applications)
    # hicolor only looks in the size directories its index.theme lists, so the icon
    # has to go into one of them (512x512 is the largest); icon2.png is 1024x1024.
    install(FILES icons/icon2_512.png DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/512x512/apps
            RENAME VBDriveAnalyzer.png)
endif()

qt_finalize_executable(VBDriveAnalyzer)

# Packaging (Debian/Ubuntu)
if(UNIX AND NOT APPLE)
    set(CPACK_GENERATOR "DEB")
    set(CPACK_PACKAGE_NAME "vbdriveanalyzer")
    set(CPACK_PACKAGE_VERSION "${PROJECT_VERSION}")
    set(CPACK_PACKAGE_CONTACT "Voltbro <info@voltbro.com>")
    set(CPACK_PACKAGE_DESCRIPTION_SUMMARY "Test bench GUI for Voltbro VBDrive actuators")
    # CPack indents continuation lines itself, so no leading spaces here.
    set(CPACK_DEBIAN_PACKAGE_DESCRIPTION
"Desktop GUI for testing Voltbro VBDrive servo drives on a load bench over
Cyphal/CAN: live telemetry, trajectory and frequency response, bandwidth,
torque constant, performance curves and torque deviation tests, with the
results stored as CSV and plotted for comparison.
.
The 1 kHz test loops need real-time priority; the package grants
CAP_SYS_NICE to the executable on installation.")
    set(CPACK_DEBIAN_PACKAGE_HOMEPAGE "https://github.com/VBCores/VBDriveAnalyzer")
    set(CPACK_DEBIAN_PACKAGE_SECTION "utils")
    set(CPACK_DEBIAN_PACKAGE_PRIORITY "optional")
    # Without this CPack stages under /usr/local, where desktop entries and
    # icons are not guaranteed to be picked up.
    set(CPACK_PACKAGING_INSTALL_PREFIX "/usr")
    set(CPACK_DEBIAN_FILE_NAME DEB-DEFAULT)
    set(CPACK_DEBIAN_PACKAGE_SHLIBDEPS ON)
    # The SVG icon/image plugins are loaded at runtime, so dpkg-shlibdeps cannot see
    # them; icons.qrc is mostly SVG. postinst runs setcap from libcap2-bin.
    set(CPACK_DEBIAN_PACKAGE_DEPENDS "libqt6svg6, libcap2-bin")
    set(CPACK_DEBIAN_PACKAGE_RECOMMENDS "qt6-wayland, qt6-gtk-platformtheme")
    set(CPACK_DEBIAN_PACKAGE_CONTROL_EXTRA
        "${CMAKE_CURRENT_SOURCE_DIR}/packaging/debian/postinst"
        "${CMAKE_CURRENT_SOURCE_DIR}/packaging/debian/postrm")
    set(CPACK_DEBIAN_PACKAGE_CONTROL_STRICT_PERMISSION ON)
    set(CPACK_STRIP_FILES ON)
    include(CPack)
endif()
