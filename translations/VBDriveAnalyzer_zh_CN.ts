<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>CanInterfaceList</name>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="29"/>
        <source>No CAN interface selected.</source>
        <translation>未选择 CAN 接口。</translation>
    </message>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="31"/>
        <source>Interface %1 is down. Bring it up, for example:
  sudo ip link set %1 up type can bitrate 500000 dbitrate 2000000 fd on</source>
        <translation>接口 %1 未启用。请启用它，例如：
  sudo ip link set %1 up type can bitrate 500000 dbitrate 2000000 fd on</translation>
    </message>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="38"/>
        <source>Interface %1 is not running in CAN FD mode (MTU %2, expected %3).
VBDrive uses Cyphal over CAN FD, so an FD-capable adapter is required.</source>
        <translation>接口 %1 未工作在 CAN FD 模式（MTU %2，应为 %3）。
VBDrive 通过 CAN FD 使用 Cyphal，因此需要支持 FD 的适配器。</translation>
    </message>
</context>
<context>
    <name>CompareController</name>
    <message>
        <location filename="../ui/compare_controller.cpp" line="236"/>
        <source>Compare · %1</source>
        <translation>比较 · %1</translation>
    </message>
    <message>
        <source>Trajectory Response</source>
        <translation type="vanished">轨迹响应</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="236"/>
        <source>Compare</source>
        <translation>比较</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="242"/>
        <source>Select a test in the list to compare</source>
        <translation>请在列表中选择要比较的测试</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="262"/>
        <source>(interrupted)</source>
        <translation>（已中断）</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="295"/>
        <source>Metric</source>
        <translation>指标</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="297"/>
        <source>Difference</source>
        <translation>差值</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="485"/>
        <source>These tests have no plot in common.</source>
        <translation>这些测试没有共同的图表。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="544"/>
        <source>%1 — reference</source>
        <translation>%1 — 参考值</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="547"/>
        <source>%1 — DYN-200</source>
        <translation>%1 — DYN-200</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="557"/>
        <source>%1 has no %2 data.</source>
        <translation>测试 %1 没有%2数据。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="558"/>
        <source>%1 has no data for %2.</source>
        <translation>测试 %1 没有%2的数据。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="566"/>
        <source>Loading...</source>
        <translation>加载中...</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="674"/>
        <source>The recordings of these tests are not loaded.</source>
        <translation>这些测试的记录尚未加载。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="683"/>
        <source>Could not create the folder %1.</source>
        <translation>无法创建文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="714"/>
        <source>%1 could not be read.</source>
        <translation>无法读取 %1。</translation>
    </message>
</context>
<context>
    <name>ConfigManager</name>
    <message>
        <location filename="../ui/config_manager.cpp" line="357"/>
        <location filename="../ui/config_manager.cpp" line="483"/>
        <source>Cannot write %1: %2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="495"/>
        <source>Settings loaded.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="497"/>
        <source>No settings file found; defaults are in use.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="500"/>
        <source>Settings file could not be read; defaults are in use.</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>CyphalBridge</name>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="138"/>
        <source>The Cyphal stack reported an internal error.</source>
        <translation>Cyphal 协议栈报告了内部错误。</translation>
    </message>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="156"/>
        <source>Could not open CAN interface %1.</source>
        <translation>无法打开 CAN 接口 %1。</translation>
    </message>
</context>
<context>
    <name>DriveLink</name>
    <message>
        <location filename="../transport/drive_link.cpp" line="82"/>
        <source>The CAN connection was closed.</source>
        <translation>CAN 连接已关闭。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="219"/>
        <source>The node stopped answering.</source>
        <translation>节点停止响应。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="229"/>
        <source>The actuator did not answer register &apos;%1&apos; in time.</source>
        <translation>驱动器未及时响应寄存器“%1”。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="315"/>
        <source>Could not send the request.</source>
        <translation>无法发送请求。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="354"/>
        <source>The answer for register &apos;%1&apos; is of the wrong type and was ignored.</source>
        <translation>寄存器“%1”的应答类型不正确，已被忽略。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="364"/>
        <source>The actuator did not accept the value.</source>
        <translation>驱动器未接受该值。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="365"/>
        <source>Register &apos;%1&apos; is read-only.</source>
        <translation>寄存器“%1”为只读。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="372"/>
        <source>The actuator kept &apos;%1&apos; at %2.</source>
        <translation>执行器将“%1”保持为 %2。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="383"/>
        <source>Register &apos;%1&apos; is not available on this actuator.</source>
        <translation>此驱动器不提供寄存器“%1”。</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="432"/>
        <source>These registers were rejected by the actuator: %1</source>
        <translation>驱动器拒绝了以下寄存器：%1</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="514"/>
        <source>These values were not sent because they do not fit the register: %1</source>
        <translation>以下值与寄存器不匹配，未发送：%1</translation>
    </message>
</context>
<context>
    <name>FreqRespSession</name>
    <message>
        <location filename="../control/freq_response_session.cpp" line="77"/>
        <source>Enabling the actuator...</source>
        <translation>正在启用执行器……</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="179"/>
        <source>Releasing the actuator...</source>
        <translation>正在释放执行器……</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="241"/>
        <source>The connection to the actuator was closed.</source>
        <translation>与执行器的连接已关闭。</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="262"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="274"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>无法禁用执行器 (is_on)：%1</translation>
    </message>
</context>
<context>
    <name>LivePlotController</name>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="143"/>
        <source>t, s</source>
        <translation type="unfinished">t，s</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="170"/>
        <source>Position</source>
        <translation type="unfinished">位置</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="172"/>
        <source>Velocity</source>
        <translation type="unfinished">速度</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="174"/>
        <source>Torque</source>
        <translation type="unfinished">转矩</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="176"/>
        <source>Torque (DYN-200)</source>
        <translation type="unfinished">转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="178"/>
        <source>Velocity (DYN-200)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="180"/>
        <source>Bus current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="182"/>
        <source>Motor temperature</source>
        <translation type="unfinished">电机温度</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="184"/>
        <source>Bus voltage</source>
        <translation type="unfinished">母线电压</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="195"/>
        <source>Reference</source>
        <translation type="unfinished">参考值</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="206"/>
        <source>Position, %1</source>
        <translation type="unfinished">位置，%1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="208"/>
        <location filename="../ui/live_plot_controller.cpp" line="214"/>
        <source>Velocity, %1</source>
        <translation type="unfinished">速度，%1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="212"/>
        <source>Torque, N%1m</source>
        <translation type="unfinished">转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="217"/>
        <source>Current, A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="219"/>
        <source>Temperature, %1C</source>
        <translation type="unfinished">温度，%1C</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="221"/>
        <source>Bus voltage, V</source>
        <translation type="unfinished">母线电压，V</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="681"/>
        <location filename="../ui/live_plot_controller.cpp" line="697"/>
        <source>The plot is not initialised.</source>
        <translation type="unfinished">图表尚未初始化。</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="704"/>
        <location filename="../ui/live_plot_controller.cpp" line="747"/>
        <source>Could not write %1: %2</source>
        <translation type="unfinished">无法写入 %1：%2</translation>
    </message>
</context>
<context>
    <name>LiveTestSession</name>
    <message>
        <location filename="../control/live_test_session.cpp" line="177"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="194"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>无法关闭执行器 (is_on)：%1</translation>
    </message>
    <message>
        <source>The actuator reports a fault (is_fault = 1).</source>
        <translation type="vanished">执行器报告故障 (is_fault = 1)。</translation>
    </message>
    <message>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation type="vanished">%1温度 %2 °C 超过了 Preferences 中设置的上限 %3 °C。</translation>
    </message>
    <message>
        <source>Stator</source>
        <translation type="vanished">定子</translation>
    </message>
    <message>
        <source>Microcontroller</source>
        <translation type="vanished">微控制器</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../mainwindow.ui" line="14"/>
        <location filename="../mainwindow.ui" line="32"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4160"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4162"/>
        <source>VBDrive Analyzer</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="39"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4163"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="63"/>
        <location filename="../mainwindow.cpp" line="3051"/>
        <location filename="../mainwindow.cpp" line="3613"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4164"/>
        <source>Connect</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="77"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4165"/>
        <source>Node ID:</source>
        <translation type="unfinished">节点 ID：</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="94"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4166"/>
        <source>VBDrive 4310R10</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="108"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4167"/>
        <source>Bus Voltage:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="115"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4168"/>
        <source>24.1 V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="129"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4169"/>
        <source>Motor Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="136"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4170"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;28 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="150"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4171"/>
        <source>MCU Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="157"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4172"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;45 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="171"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4173"/>
        <source>k_t:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="178"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4174"/>
        <source>0.73</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="198"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4175"/>
        <source>Preferences</source>
        <translation type="unfinished">首选项</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4177"/>
        <source>&lt;Select test&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="229"/>
        <location filename="../mainwindow.cpp" line="487"/>
        <location filename="../mainwindow.cpp" line="1220"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4178"/>
        <source>Live Test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="234"/>
        <location filename="../mainwindow.ui" line="286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4179"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4188"/>
        <source>Get k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="239"/>
        <location filename="../mainwindow.ui" line="291"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4180"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4189"/>
        <source>Performance</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="244"/>
        <location filename="../mainwindow.ui" line="296"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4190"/>
        <source>Bandwidth</source>
        <translation type="unfinished">带宽</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="249"/>
        <location filename="../mainwindow.ui" line="301"/>
        <location filename="../mainwindow.cpp" line="2025"/>
        <location filename="../mainwindow.cpp" line="2117"/>
        <location filename="../mainwindow.cpp" line="2133"/>
        <location filename="../mainwindow.cpp" line="2188"/>
        <location filename="../mainwindow.cpp" line="3714"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4182"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4191"/>
        <source>Frequency Response</source>
        <translation>频率响应</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="254"/>
        <location filename="../mainwindow.ui" line="306"/>
        <location filename="../mainwindow.cpp" line="1553"/>
        <location filename="../mainwindow.cpp" line="1744"/>
        <location filename="../mainwindow.cpp" line="1760"/>
        <location filename="../mainwindow.cpp" line="1767"/>
        <location filename="../mainwindow.cpp" line="1820"/>
        <location filename="../mainwindow.cpp" line="3705"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4183"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4192"/>
        <source>Trajectory Response</source>
        <translation>轨迹响应</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="262"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4185"/>
        <source>NEW TEST</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="278"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4187"/>
        <source>RECENT RESULTS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="315"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4197"/>
        <source>Name</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="320"/>
        <location filename="../mainwindow.ui" line="439"/>
        <location filename="../mainwindow.ui" line="911"/>
        <location filename="../mainwindow.ui" line="1080"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4196"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4203"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4229"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4235"/>
        <source>Date</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="325"/>
        <location filename="../mainwindow.ui" line="459"/>
        <location filename="../mainwindow.ui" line="937"/>
        <location filename="../mainwindow.ui" line="1100"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4204"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4230"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4236"/>
        <source>Time</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="362"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4199"/>
        <source>Step Response</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="388"/>
        <location filename="../mainwindow.ui" line="847"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4200"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4227"/>
        <source>x</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="399"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4201"/>
        <source>Model</source>
        <translation>型号</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="419"/>
        <location filename="../mainwindow.ui" line="1682"/>
        <location filename="../mainwindow.ui" line="2209"/>
        <location filename="../mainwindow.ui" line="3758"/>
        <location filename="../mainwindow.ui" line="4291"/>
        <location filename="../mainwindow.ui" line="4948"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4202"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4302"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4405"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4441"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4483"/>
        <source>Test Name</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="479"/>
        <location filename="../mainwindow.ui" line="967"/>
        <location filename="../mainwindow.ui" line="1130"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4205"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4231"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4237"/>
        <source>Comment:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4206"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="519"/>
        <location filename="../mainwindow.ui" line="1188"/>
        <location filename="../mainwindow.ui" line="1483"/>
        <location filename="../mainwindow.ui" line="2099"/>
        <location filename="../mainwindow.ui" line="3696"/>
        <location filename="../mainwindow.ui" line="4209"/>
        <location filename="../mainwindow.ui" line="4736"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4208"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4239"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4254"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4295"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4402"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4436"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4472"/>
        <source>Conditions</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2253"/>
        <location filename="../mainwindow.ui" line="3077"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4306"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4356"/>
        <source>Frequency</source>
        <translation type="unfinished">频率</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2292"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4309"/>
        <source>Square</source>
        <translation type="unfinished">方波</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="560"/>
        <location filename="../mainwindow.ui" line="1219"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4209"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4240"/>
        <source>Numerical Results</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="588"/>
        <location filename="../mainwindow.ui" line="1259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4211"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4241"/>
        <source>Plot Type:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="611"/>
        <location filename="../mainwindow.ui" line="1295"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4242"/>
        <source>Data:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1571"/>
        <location filename="../mainwindow.ui" line="1987"/>
        <location filename="../mainwindow.ui" line="2344"/>
        <location filename="../mainwindow.ui" line="2646"/>
        <location filename="../mainwindow.ui" line="2839"/>
        <location filename="../mainwindow.ui" line="3184"/>
        <location filename="../mainwindow.ui" line="3483"/>
        <location filename="../mainwindow.ui" line="4092"/>
        <location filename="../mainwindow.ui" line="4624"/>
        <location filename="../mainwindow.ui" line="4961"/>
        <location filename="../mainwindow.ui" line="5456"/>
        <location filename="../mainwindow.cpp" line="178"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4260"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4314"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4333"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4345"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4362"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4380"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4428"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4465"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4485"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4517"/>
        <source>Position</source>
        <translation type="unfinished">位置</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1585"/>
        <location filename="../mainwindow.ui" line="1992"/>
        <location filename="../mainwindow.ui" line="2358"/>
        <location filename="../mainwindow.ui" line="2651"/>
        <location filename="../mainwindow.ui" line="2872"/>
        <location filename="../mainwindow.ui" line="3177"/>
        <location filename="../mainwindow.ui" line="3488"/>
        <location filename="../mainwindow.ui" line="4097"/>
        <location filename="../mainwindow.ui" line="4629"/>
        <location filename="../mainwindow.ui" line="4975"/>
        <location filename="../mainwindow.ui" line="5461"/>
        <location filename="../mainwindow.cpp" line="180"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4262"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4289"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4316"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4334"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4347"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4361"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4381"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4429"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4466"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4487"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4518"/>
        <source>Velocity</source>
        <translation type="unfinished">速度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1592"/>
        <location filename="../mainwindow.ui" line="1997"/>
        <location filename="../mainwindow.ui" line="2365"/>
        <location filename="../mainwindow.ui" line="2656"/>
        <location filename="../mainwindow.ui" line="2905"/>
        <location filename="../mainwindow.ui" line="3170"/>
        <location filename="../mainwindow.ui" line="3493"/>
        <location filename="../mainwindow.ui" line="4102"/>
        <location filename="../mainwindow.ui" line="4634"/>
        <location filename="../mainwindow.ui" line="4982"/>
        <location filename="../mainwindow.ui" line="5466"/>
        <location filename="../mainwindow.cpp" line="182"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4290"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4317"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4335"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4349"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4360"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4382"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4430"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4467"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4488"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4519"/>
        <source>Torque</source>
        <translation type="unfinished">转矩</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">温度</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="192"/>
        <source>Bus Voltage</source>
        <translation type="unfinished">母线电压</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="754"/>
        <location filename="../mainwindow.cpp" line="2647"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4221"/>
        <source>Run Again</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="761"/>
        <location filename="../mainwindow.cpp" line="2842"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4222"/>
        <source>Compare</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="768"/>
        <location filename="../mainwindow.ui" line="1325"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4223"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4243"/>
        <source>Save As…</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="788"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4224"/>
        <source>Write k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="821"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4226"/>
        <source>COMPARE · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="881"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4228"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="980"/>
        <location filename="../mainwindow.ui" line="1143"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4232"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4238"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1017"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4233"/>
        <source>VS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1050"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4234"/>
        <source>Test 2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1470"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4253"/>
        <source>NEW TEST · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1507"/>
        <location filename="../mainwindow.ui" line="1526"/>
        <location filename="../mainwindow.ui" line="1628"/>
        <location filename="../mainwindow.ui" line="2153"/>
        <location filename="../mainwindow.ui" line="3084"/>
        <location filename="../mainwindow.ui" line="4822"/>
        <location filename="../mainwindow.ui" line="4897"/>
        <location filename="../mainwindow.ui" line="5084"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4255"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4256"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4266"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4298"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4475"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4480"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4495"/>
        <source> Hz</source>
        <translation type="unfinished"> Hz</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1551"/>
        <location filename="../mainwindow.ui" line="2216"/>
        <location filename="../mainwindow.ui" line="3044"/>
        <location filename="../mainwindow.ui" line="5071"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4257"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4303"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4354"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4494"/>
        <source>Amplitude</source>
        <translation type="unfinished">幅值</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1558"/>
        <location filename="../mainwindow.ui" line="2202"/>
        <location filename="../mainwindow.ui" line="3838"/>
        <location filename="../mainwindow.ui" line="4373"/>
        <location filename="../mainwindow.ui" line="4792"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4258"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4301"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4410"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4447"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4473"/>
        <source>Comment</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1565"/>
        <location filename="../mainwindow.ui" line="2338"/>
        <location filename="../mainwindow.ui" line="4955"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4484"/>
        <source>Reference Value</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1578"/>
        <location filename="../mainwindow.ui" line="2351"/>
        <location filename="../mainwindow.ui" line="4968"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4261"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4315"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4486"/>
        <source>Position + Velocity</source>
        <translation type="unfinished">位置 + 速度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1608"/>
        <location filename="../mainwindow.ui" line="2146"/>
        <location filename="../mainwindow.ui" line="2938"/>
        <location filename="../mainwindow.ui" line="3110"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4264"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4297"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4351"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4358"/>
        <source>Kp</source>
        <translation type="unfinished">Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1621"/>
        <location filename="../mainwindow.ui" line="2223"/>
        <location filename="../mainwindow.ui" line="2968"/>
        <location filename="../mainwindow.ui" line="3140"/>
        <location filename="../mainwindow.ui" line="4366"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4265"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4304"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4352"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4446"/>
        <source>Kd</source>
        <translation type="unfinished">Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1663"/>
        <location filename="../mainwindow.ui" line="2319"/>
        <location filename="../mainwindow.ui" line="2846"/>
        <location filename="../mainwindow.ui" line="3051"/>
        <location filename="../mainwindow.ui" line="4922"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4267"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4355"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4481"/>
        <source> rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1711"/>
        <location filename="../mainwindow.ui" line="5035"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4269"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4492"/>
        <source>First Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1724"/>
        <location filename="../mainwindow.ui" line="2756"/>
        <location filename="../mainwindow.ui" line="3771"/>
        <location filename="../mainwindow.ui" line="4233"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4270"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4340"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4406"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4437"/>
        <source>Step</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1737"/>
        <location filename="../mainwindow.ui" line="4809"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4271"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4474"/>
        <source>Last Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1787"/>
        <location filename="../mainwindow.ui" line="2463"/>
        <location filename="../mainwindow.ui" line="3892"/>
        <location filename="../mainwindow.ui" line="4424"/>
        <location filename="../mainwindow.ui" line="5191"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4272"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4319"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4412"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4449"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4497"/>
        <source>Running Test...</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1837"/>
        <location filename="../mainwindow.ui" line="5239"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4273"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4498"/>
        <source>Current Frequency:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1844"/>
        <location filename="../mainwindow.ui" line="3949"/>
        <location filename="../mainwindow.ui" line="4481"/>
        <location filename="../mainwindow.ui" line="5246"/>
        <location filename="../mainwindow.ui" line="5277"/>
        <location filename="../mainwindow.ui" line="5301"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4274"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4414"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4451"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4499"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4502"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4504"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1854"/>
        <location filename="../mainwindow.ui" line="5256"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4275"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4500"/>
        <source>Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1868"/>
        <location filename="../mainwindow.ui" line="2564"/>
        <location filename="../mainwindow.ui" line="3973"/>
        <location filename="../mainwindow.ui" line="4505"/>
        <location filename="../mainwindow.ui" line="5351"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4277"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4326"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4417"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4454"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4508"/>
        <source>Position:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1875"/>
        <location filename="../mainwindow.ui" line="2533"/>
        <location filename="../mainwindow.ui" line="3980"/>
        <location filename="../mainwindow.ui" line="4512"/>
        <location filename="../mainwindow.ui" line="5399"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4278"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4322"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4455"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4514"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1885"/>
        <location filename="../mainwindow.ui" line="2557"/>
        <location filename="../mainwindow.ui" line="3990"/>
        <location filename="../mainwindow.ui" line="4522"/>
        <location filename="../mainwindow.ui" line="5358"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4279"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4325"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4419"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4456"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4509"/>
        <source>rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1892"/>
        <location filename="../mainwindow.ui" line="2571"/>
        <location filename="../mainwindow.ui" line="3997"/>
        <location filename="../mainwindow.ui" line="4529"/>
        <location filename="../mainwindow.ui" line="5344"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4280"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4327"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4420"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4507"/>
        <source>Velocity:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1899"/>
        <location filename="../mainwindow.ui" line="2513"/>
        <location filename="../mainwindow.ui" line="4004"/>
        <location filename="../mainwindow.ui" line="4536"/>
        <location filename="../mainwindow.ui" line="5365"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4281"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4320"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4421"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4458"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4510"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1909"/>
        <location filename="../mainwindow.ui" line="2543"/>
        <location filename="../mainwindow.ui" line="4014"/>
        <location filename="../mainwindow.ui" line="4546"/>
        <location filename="../mainwindow.ui" line="5337"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4282"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4323"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4422"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4459"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4506"/>
        <source>rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1916"/>
        <location filename="../mainwindow.ui" line="2578"/>
        <location filename="../mainwindow.ui" line="4021"/>
        <location filename="../mainwindow.ui" line="4553"/>
        <location filename="../mainwindow.ui" line="5392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4328"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4423"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4460"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4513"/>
        <source>Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1923"/>
        <location filename="../mainwindow.ui" line="2523"/>
        <location filename="../mainwindow.ui" line="4028"/>
        <location filename="../mainwindow.ui" line="4560"/>
        <location filename="../mainwindow.ui" line="5375"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4284"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4321"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4424"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4461"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4511"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1933"/>
        <location filename="../mainwindow.ui" line="2585"/>
        <location filename="../mainwindow.ui" line="3959"/>
        <location filename="../mainwindow.ui" line="4038"/>
        <location filename="../mainwindow.ui" line="4570"/>
        <location filename="../mainwindow.ui" line="5385"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4285"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4329"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4415"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4425"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4462"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4512"/>
        <source>N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1966"/>
        <location filename="../mainwindow.ui" line="2625"/>
        <location filename="../mainwindow.ui" line="3462"/>
        <location filename="../mainwindow.ui" line="4071"/>
        <location filename="../mainwindow.ui" line="4603"/>
        <location filename="../mainwindow.ui" line="5435"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4287"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4332"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4379"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4427"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4516"/>
        <source>Live Signal</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2052"/>
        <location filename="../mainwindow.ui" line="2711"/>
        <location filename="../mainwindow.ui" line="4162"/>
        <location filename="../mainwindow.ui" line="4689"/>
        <location filename="../mainwindow.ui" line="5521"/>
        <location filename="../mainwindow.cpp" line="1870"/>
        <location filename="../mainwindow.cpp" line="2246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4292"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4337"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4433"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4469"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4521"/>
        <source>Run Test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2086"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4294"/>
        <source>NEW TEST · TRAJECTORY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2123"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4296"/>
        <source>Periods</source>
        <translation type="unfinished">周期数</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2188"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4299"/>
        <source>k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4300"/>
        <source>I_Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4305"/>
        <source>I_Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2260"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4307"/>
        <source>I_Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4308"/>
        <source>Trajectory Form</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2299"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4310"/>
        <source>Sine</source>
        <translation type="unfinished">正弦</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2306"/>
        <location filename="../mainwindow.ui" line="2780"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4343"/>
        <source>Triangle</source>
        <translation type="unfinished">三角波</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2407"/>
        <location filename="../mainwindow.ui" line="3312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4318"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4370"/>
        <source> N·m/A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2735"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4339"/>
        <source>Trajectory</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2766"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4341"/>
        <source>Sin</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2773"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4342"/>
        <source>Meander</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2812"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4344"/>
        <source>Step Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2879"/>
        <location filename="../mainwindow.ui" line="4243"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4348"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4438"/>
        <source> rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2912"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4350"/>
        <source> N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3020"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4353"/>
        <source>Trajectory Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4363"/>
        <source>+derivative</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3208"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4364"/>
        <source>Brake</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4365"/>
        <source>Voltage</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3227"/>
        <location filename="../mainwindow.ui" line="4262"/>
        <location filename="../mainwindow.ui" line="4328"/>
        <location filename="../mainwindow.ui" line="4347"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4366"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4439"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4444"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4445"/>
        <source> V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3271"/>
        <location filename="../mainwindow.cpp" line="1236"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4367"/>
        <source>Run</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4368"/>
        <source>Registers</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3299"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4369"/>
        <source>Torque const</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3331"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4371"/>
        <source>Current Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3360"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4372"/>
        <source>Current Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3389"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4373"/>
        <source>Current Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4374"/>
        <source>Write</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3425"/>
        <location filename="../mainwindow.ui" line="3432"/>
        <location filename="../mainwindow.ui" line="3439"/>
        <location filename="../mainwindow.ui" line="3446"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4375"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4377"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4378"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3498"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4383"/>
        <source>Ext Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3503"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4384"/>
        <source>Ext Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3508"/>
        <location filename="../mainwindow.ui" line="4107"/>
        <location filename="../mainwindow.cpp" line="190"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4385"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4431"/>
        <source>Motor Temp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3530"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4388"/>
        <source>Play/Pause Plot Data</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3550"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4391"/>
        <source>Save Plot</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="668"/>
        <location filename="../mainwindow.ui" line="1366"/>
        <location filename="../mainwindow.ui" line="3577"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4213"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4244"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4392"/>
        <source>X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="675"/>
        <location filename="../mainwindow.ui" line="696"/>
        <location filename="../mainwindow.ui" line="717"/>
        <location filename="../mainwindow.ui" line="738"/>
        <location filename="../mainwindow.ui" line="1373"/>
        <location filename="../mainwindow.ui" line="1394"/>
        <location filename="../mainwindow.ui" line="1415"/>
        <location filename="../mainwindow.ui" line="1436"/>
        <location filename="../mainwindow.ui" line="3584"/>
        <location filename="../mainwindow.ui" line="3605"/>
        <location filename="../mainwindow.ui" line="3626"/>
        <location filename="../mainwindow.ui" line="3647"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4218"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4220"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4245"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4247"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4249"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4251"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4393"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4395"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4397"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4399"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="689"/>
        <location filename="../mainwindow.ui" line="1387"/>
        <location filename="../mainwindow.ui" line="3598"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4215"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4394"/>
        <source>Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="710"/>
        <location filename="../mainwindow.ui" line="1408"/>
        <location filename="../mainwindow.ui" line="3619"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4248"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4396"/>
        <source>Dist X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="731"/>
        <location filename="../mainwindow.ui" line="1429"/>
        <location filename="../mainwindow.ui" line="3640"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4219"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4250"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4398"/>
        <source>Dist Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3683"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4401"/>
        <source>NEW TEST · GET TORQUE CONSTANT</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3726"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4403"/>
        <source>First Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3733"/>
        <location filename="../mainwindow.ui" line="3791"/>
        <location filename="../mainwindow.ui" line="3810"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4404"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4408"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4409"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3784"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4407"/>
        <source>Last Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3942"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4413"/>
        <source>Current Desired Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4196"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4435"/>
        <source>NEW TEST · PERFORMANCE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4281"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4440"/>
        <source>Last Ext Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4314"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4442"/>
        <source>First Ext Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4321"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4443"/>
        <source>Ref Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4474"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4450"/>
        <source>External Current:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4491"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4452"/>
        <source>A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4723"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4471"/>
        <source>NEW TEST · BANDWIDTH</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4841"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4476"/>
        <source>First Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4855"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4478"/>
        <source>First Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4884"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4479"/>
        <source>Step Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4941"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4482"/>
        <source>Last Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4992"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4489"/>
        <source>Last Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5021"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4490"/>
        <source>Step Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5064"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4493"/>
        <source>Step Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5270"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4501"/>
        <source>Current Kp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5294"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4503"/>
        <source>Current Kd:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5556"/>
        <location filename="../mainwindow.cpp" line="3559"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4522"/>
        <source>No actuator connected</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5579"/>
        <location filename="../mainwindow.cpp" line="3561"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4523"/>
        <source>Press the Connect button in the top-left corner to start a new test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5602"/>
        <location filename="../mainwindow.cpp" line="3562"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4524"/>
        <source>You can still view previous results</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="184"/>
        <source>Torque (DYN-200)</source>
        <translation type="unfinished">转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="186"/>
        <source>Velocity (DYN-200)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="188"/>
        <source>Current</source>
        <translation type="unfinished">电流</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="490"/>
        <source>Live Test was stopped: %1</source>
        <translation>Live Test 已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="494"/>
        <source>Live Test stopped</source>
        <translation>Live Test 已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="520"/>
        <location filename="../mainwindow.cpp" line="2793"/>
        <source>No file was selected.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="544"/>
        <location filename="../mainwindow.cpp" line="2800"/>
        <source>Saved to %1.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="546"/>
        <location filename="../mainwindow.cpp" line="2778"/>
        <location filename="../mainwindow.cpp" line="2802"/>
        <source>Save plot</source>
        <translation>保存图表</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="812"/>
        <location filename="../mainwindow.cpp" line="3650"/>
        <source>Connect an actuator to open Live Test.</source>
        <translation>请先连接执行器再打开 Live Test。</translation>
    </message>
    <message>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before running Live Test.</source>
        <translation type="vanished">执行器报告故障 (is_fault = 1)。请在运行 Live Test 前清除故障。</translation>
    </message>
    <message>
        <source>%1 temperature %2 °C is above the limit of %3 °C set in Preferences.</source>
        <translation type="vanished">%1温度 %2 °C 高于 Preferences 中设置的上限 %3 °C。</translation>
    </message>
    <message>
        <source>Stator</source>
        <translation type="vanished">定子</translation>
    </message>
    <message>
        <source>Microcontroller</source>
        <translation type="vanished">微控制器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1239"/>
        <source>Starting...</source>
        <translation>正在启动……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1242"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1245"/>
        <location filename="../mainwindow.cpp" line="1872"/>
        <location filename="../mainwindow.cpp" line="2248"/>
        <source>Stopping...</source>
        <translation>正在停止……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1345"/>
        <source>No changes to write.</source>
        <translation>没有需要写入的更改。</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1350"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>正在写入 %n 个寄存器；在执行器确认之前 Run 不可用。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1368"/>
        <source>Some registers were not written</source>
        <translation>部分寄存器未写入</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1381"/>
        <source>Registers written.</source>
        <translation>寄存器已写入。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1399"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>制动器未连接：测试台板无响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1403"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>DYN-200 扭矩传感器未连接：测试台板无响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1480"/>
        <location filename="../mainwindow.cpp" line="1971"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>幅值必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1482"/>
        <location filename="../mainwindow.cpp" line="1974"/>
        <source>The frequency must be greater than zero.</source>
        <translation>频率必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1594"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>执行器没有发送遥测数据（voltbro.foc.State），测试将无法记录任何数据。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1600"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>轴正在以 %1 rad/s 的速度旋转。请等待轴停止后再开始测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1614"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>轴当前位于 %1 %2。位置参考从零开始，因此测试开始时执行器会将轴移动到零位。

是否开始测试？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1654"/>
        <source>%1 h %2 min</source>
        <translation>%1 小时 %2 分钟</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1655"/>
        <source>%1 min %2 s</source>
        <translation>%1 分钟 %2 秒</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1656"/>
        <source>%1 s</source>
        <translation>%1 秒</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1661"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>测试预计耗时约 %1，超过 Preferences 中设置的 %n 分钟。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1665"/>
        <source>Start the test?</source>
        <translation>开始测试？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1666"/>
        <source>Continue</source>
        <translation>继续</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1678"/>
        <location filename="../mainwindow.cpp" line="2059"/>
        <source>Preparing...</source>
        <translation>正在准备……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1681"/>
        <location filename="../mainwindow.cpp" line="2062"/>
        <source>Finishing...</source>
        <translation>正在结束……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1728"/>
        <source>Running: period %1/%2</source>
        <translation>运行中：第 %1/%2 个周期</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1737"/>
        <location filename="../mainwindow.cpp" line="2110"/>
        <source>Cancelled.</source>
        <translation>已取消。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1740"/>
        <location filename="../mainwindow.cpp" line="2113"/>
        <source>The test did not start.</source>
        <translation>测试未能启动。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1745"/>
        <location filename="../mainwindow.cpp" line="2118"/>
        <source>The test did not start: %1</source>
        <translation>测试未能启动：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1761"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>kt、kp、ki 和 kd 的原始值可能未被写回：%1

请在 Live Test 面板中检查。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1773"/>
        <location filename="../mainwindow.cpp" line="2138"/>
        <source>Stopped.</source>
        <translation>已停止。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1774"/>
        <location filename="../mainwindow.cpp" line="2139"/>
        <source>Stopped: %1</source>
        <translation>已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1778"/>
        <source>Trajectory Response stopped</source>
        <translation>轨迹响应已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1630"/>
        <source>The test was stopped before the end.</source>
        <translation>测试在结束前被停止。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1631"/>
        <source>The test was stopped: %1</source>
        <translation>测试已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1632"/>
        <source>Save the data collected so far?</source>
        <translation>是否保存已采集的数据？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1779"/>
        <location filename="../mainwindow.cpp" line="2144"/>
        <source>Stopped; the data were discarded.</source>
        <translation>已停止，数据已丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1798"/>
        <location filename="../mainwindow.cpp" line="2160"/>
        <source>Calculating...</source>
        <translation>正在计算……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1806"/>
        <location filename="../mainwindow.cpp" line="2173"/>
        <source>Saving...</source>
        <translation>正在保存……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1819"/>
        <location filename="../mainwindow.cpp" line="2187"/>
        <source>The test could not be saved.</source>
        <translation>无法保存测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1821"/>
        <location filename="../mainwindow.cpp" line="2189"/>
        <source>The test could not be saved: %1</source>
        <translation>无法保存测试：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1823"/>
        <location filename="../mainwindow.cpp" line="2194"/>
        <source>Done: %1</source>
        <translation>完成：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1824"/>
        <location filename="../mainwindow.cpp" line="2212"/>
        <source>Test saved to %1.</source>
        <translation>测试已保存到 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1873"/>
        <location filename="../mainwindow.cpp" line="2249"/>
        <source>Stop Test</source>
        <translation>停止测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1876"/>
        <location filename="../mainwindow.cpp" line="2252"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1978"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>终止频率不能低于起始频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1980"/>
        <source>The step must be greater than zero.</source>
        <translation>步长必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2099"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>步骤 %1/%2：%3 Hz</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2143"/>
        <source>Frequency Response stopped</source>
        <translation>频率响应已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2199"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>带宽高于测试的最高频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2203"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>带宽低于测试的最低频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2206"/>
        <source>No frequency could be measured.</source>
        <translation>未能测得任何频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2302"/>
        <source>Test results</source>
        <translation>测试结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2399"/>
        <source>The test being compared</source>
        <translation>正在比较的主测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2492"/>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2493"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2510"/>
        <location filename="../mainwindow.cpp" line="2528"/>
        <source>Rename test</source>
        <translation>重命名测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2511"/>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2542"/>
        <source>Renamed to %1.</source>
        <translation>已重命名为 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2554"/>
        <location filename="../mainwindow.cpp" line="2584"/>
        <source>Delete test</source>
        <translation>删除测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2555"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>删除测试“%1”（%2 %3）及其全部文件？

文件夹将被永久删除，不会移至回收站。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2582"/>
        <source>Deleted %1.</source>
        <translation>已删除 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2648"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>原测试的以下数值超出当前字段允许的范围，已被调整：
%1

请在运行测试前检查。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2775"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 已存在。是否覆盖？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2776"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>以下文件已存在：
%1

是否覆盖？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2876"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>这是正在比较的主测试。请选择其他测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2880"/>
        <location filename="../mainwindow.cpp" line="3679"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>只能比较同一类型的测试。</translation>
    </message>
    <message>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation type="vanished">只能比较波形相同（%1）的测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3051"/>
        <location filename="../mainwindow.cpp" line="3611"/>
        <source>Disconnect</source>
        <translation>断开</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3051"/>
        <location filename="../mainwindow.cpp" line="3612"/>
        <source>Connecting...</source>
        <translation>正在连接...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3051"/>
        <location filename="../mainwindow.cpp" line="3610"/>
        <source>Disconnecting...</source>
        <translation>正在断开...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3076"/>
        <location filename="../mainwindow.cpp" line="3084"/>
        <location filename="../mainwindow.cpp" line="3149"/>
        <location filename="../mainwindow.cpp" line="3174"/>
        <source>Connection failed</source>
        <translation>连接失败</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3077"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>未选择驱动器的 CAN 接口。请在“首选项”窗口中选择。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3085"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

请检查该接口，或在“首选项”窗口中选择其他接口。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3092"/>
        <source>Listening for actuators on %1...</source>
        <translation>正在 %1 上搜索驱动器...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3118"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>断开前正在停止测试……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3121"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>断开前正在停止 Live Test……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3133"/>
        <source>Disconnected.</source>
        <translation>已断开。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3158"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>%2 秒内 %1 上没有 VBDrive 驱动器响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3166"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>总线上的其他 Cyphal 节点：%1。</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="3194"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>已连接到 %1：找到 %n 个驱动器。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3202"/>
        <source>node %1 (%2)</source>
        <translation>节点 %1（%2）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3205"/>
        <source>Actuator fault</source>
        <translation>驱动器故障</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3206"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>以下驱动器报告故障（is_fault = 1）：%1。

在故障清除之前无法对其运行测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3218"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>驱动器 %1（节点 %2）出现在总线上并报告故障。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3221"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>驱动器 %1（节点 %2）出现在总线上。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3296"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>无法读取“%1”：%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3347"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>驱动器节点 %1 停止发送心跳。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3363"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>写入寄存器后执行器 %1（节点 %2）停止响应；正在等待其重启……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3384"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>驱动器 %1（节点 %2）停止发送心跳。连接已关闭。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3393"/>
        <source>Connection lost</source>
        <translation>连接丢失</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3408"/>
        <source>Actuator node %1 is back.</source>
        <translation>执行器节点 %1 已恢复连接。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3533"/>
        <source>V</source>
        <translation>V</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3568"/>
        <source>actuator</source>
        <translation>驱动器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3570"/>
        <source>torque sensor</source>
        <translation>扭矩传感器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3572"/>
        <source>brake</source>
        <translation>制动器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3576"/>
        <source>Actuator and all the testbench devices are connected</source>
        <translation>驱动器和所有测试台设备均已连接</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3577"/>
        <source>You can start any test you want</source>
        <translation>可以开始任何测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3578"/>
        <source>You also can view previous results</source>
        <translation>也可以查看以往的结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3581"/>
        <source>Testbench is not fully ready</source>
        <translation>测试台尚未完全就绪</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3583"/>
        <source>These devices are not connected: %1</source>
        <translation>以下设备未连接：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3585"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>请检查物理连接，或在“首选项”窗口中配置设备</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3659"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>请先连接执行器再重新运行测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3669"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>暂不支持查看此类测试的结果。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3675"/>
        <source>Connect to the actuator to start a new test.</source>
        <translation>请先连接执行器再开始新测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3706"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>轨迹响应测试正在运行。是否停止测试并关闭程序？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3715"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>频率响应测试正在运行。是否停止测试并关闭程序？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3726"/>
        <source>Stopping the test before closing...</source>
        <translation>关闭前正在停止测试……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3727"/>
        <source>Stopping Live Test before closing...</source>
        <translation>关闭前正在停止 Live Test……</translation>
    </message>
</context>
<context>
    <name>PreferencesDialog</name>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="14"/>
        <source>Preferences</source>
        <translation>首选项</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="39"/>
        <source>Interface</source>
        <translation>界面</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="56"/>
        <source>Language:</source>
        <translation>语言：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="66"/>
        <source>Theme:</source>
        <translation>主题：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="74"/>
        <source>Dark</source>
        <translation>深色</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="79"/>
        <source>Light</source>
        <translation>浅色</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="87"/>
        <source>Font size:</source>
        <translation>字体大小：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="100"/>
        <location filename="../ui/preferences_dialog.ui" line="286"/>
        <source> pt</source>
        <translation> pt</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="107"/>
        <source>Angle units:</source>
        <translation>角度单位：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="115"/>
        <source>Radians</source>
        <translation>弧度</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="120"/>
        <source>Degrees</source>
        <translation>度</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="128"/>
        <source>Decimal places in results:</source>
        <translation>结果小数位数：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="161"/>
        <source>Plots</source>
        <translation>图表</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="178"/>
        <source>Plot refresh rate during a test:</source>
        <translation>测试期间图表刷新频率：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="191"/>
        <location filename="../ui/preferences_dialog.ui" line="691"/>
        <source> Hz</source>
        <translation> Hz</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="198"/>
        <source>Time window:</source>
        <translation>时间窗口：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="217"/>
        <location filename="../ui/preferences_dialog.ui" line="243"/>
        <source> s</source>
        <translation> s</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="224"/>
        <source>Maximum time in live plot:</source>
        <translation>实时图表最长时间：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="246"/>
        <source>How much history a live plot keeps. A paused plot can be scrolled back over it.</source>
        <translation>实时图表保留的历史时长。暂停时可在此范围内回看。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="253"/>
        <source>Line width:</source>
        <translation>线宽：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="266"/>
        <source> px</source>
        <translation> px</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="273"/>
        <source>Plot font size:</source>
        <translation>图表字体大小：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="293"/>
        <source>Default save format:</source>
        <translation>默认保存格式：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="324"/>
        <source>Default save DPI:</source>
        <translation>默认保存 DPI：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="376"/>
        <source>Connection</source>
        <translation>连接</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="393"/>
        <source>Actuator</source>
        <translation>驱动器</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="403"/>
        <location filename="../ui/preferences_dialog.ui" line="480"/>
        <source>CAN interface:</source>
        <translation>CAN 接口：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="418"/>
        <source>Refresh</source>
        <translation>刷新</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="421"/>
        <source>Scan the system for CAN FD interfaces again</source>
        <translation>重新扫描系统中的 CAN FD 接口</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="430"/>
        <source>Local node ID:</source>
        <translation>本机节点 ID：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="443"/>
        <location filename="../ui/preferences_dialog.cpp" line="255"/>
        <source>Node ID this application announces on the CAN bus. It must not collide with any device.</source>
        <translation>本程序在 CAN 总线上使用的节点 ID，不得与任何设备冲突。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="450"/>
        <source>Connect automatically at startup</source>
        <translation>启动时自动连接</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="453"/>
        <source>Opens the last used CAN interface and selects the last used actuator when the program starts.</source>
        <translation>程序启动时打开上次使用的 CAN 接口并选择上次使用的驱动器。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="470"/>
        <source>Testbench board (torque sensor and brake)</source>
        <translation>测试台板（扭矩传感器和制动器）</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="490"/>
        <source>Node ID:</source>
        <translation>节点 ID：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="507"/>
        <source>External torque subject ID:</source>
        <translation>外部扭矩 Subject ID：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="524"/>
        <source>External velocity subject ID:</source>
        <translation>外部速度 Subject ID：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="541"/>
        <source>Brake command subject ID:</source>
        <translation>制动指令 Subject ID：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="558"/>
        <source>Torque scale:</source>
        <translation>扭矩系数：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="577"/>
        <source>Raw torque sensor reading is multiplied by this factor to get N·m.</source>
        <translation>扭矩传感器原始读数乘以此系数得到 N·m。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="584"/>
        <source>Velocity scale:</source>
        <translation>速度系数：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="603"/>
        <source>Raw torque sensor velocity reading is multiplied by this factor to get rad/s.</source>
        <translation>扭矩传感器原始速度读数乘以此系数得到 rad/s。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="626"/>
        <source>Storage</source>
        <translation>存储</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="643"/>
        <source>recent_tests folder:</source>
        <translation>recent_tests 文件夹：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="655"/>
        <source>Default location</source>
        <translation>默认位置</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="662"/>
        <source>Browse...</source>
        <translation>浏览...</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="671"/>
        <source>Ask for confirmation before deleting a test</source>
        <translation>删除测试前请求确认</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="678"/>
        <source>Test data logging rate:</source>
        <translation>测试数据记录频率：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="694"/>
        <source>How often test data is written to the result files. 1000 Hz keeps every sample.</source>
        <translation>测试数据写入结果文件的频率。1000 Hz 会保存每个采样点。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="717"/>
        <source>Safety</source>
        <translation>安全</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="734"/>
        <source>Maximum stator temperature:</source>
        <translation>定子最高温度：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="753"/>
        <location filename="../ui/preferences_dialog.ui" line="782"/>
        <source> °C</source>
        <translation> °C</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="756"/>
        <source>A running test is aborted when the motor temperature exceeds this value.</source>
        <translation>电机温度超过此值时，正在进行的测试将被中止。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="763"/>
        <source>Maximum MCU temperature:</source>
        <translation>MCU 最高温度：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="785"/>
        <source>A running test is aborted when the controller temperature exceeds this value.</source>
        <translation>控制器温度超过此值时，正在进行的测试将被中止。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="792"/>
        <source>Long test warning:</source>
        <translation>长时间测试提醒：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="805"/>
        <source> min</source>
        <translation> 分钟</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="808"/>
        <source>Bandwidth asks for confirmation when its estimated duration exceeds this.</source>
        <translation>Bandwidth 测试的预计时长超过此值时将请求确认。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="209"/>
        <source>Not selected</source>
        <translation>未选择</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="217"/>
        <source>%1 (down)</source>
        <translation>%1（未启用）</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="226"/>
        <source>%1 (not found)</source>
        <translation>%1（未找到）</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="228"/>
        <source>This interface is not present in the system right now.</source>
        <translation>系统中当前没有此接口。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="239"/>
        <source>Select the recent_tests folder</source>
        <translation>选择 recent_tests 文件夹</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="247"/>
        <source>System</source>
        <translation>跟随系统</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="249"/>
        <source>Disconnect to change.</source>
        <translation>断开连接后才能更改。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="261"/>
        <source>No CAN interface has been used yet.</source>
        <translation>尚未使用过任何 CAN 接口。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="263"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>上次使用：%1，节点 ID %2。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="266"/>
        <source>Last used: %1.</source>
        <translation>上次使用：%1。</translation>
    </message>
</context>
<context>
    <name>RestoreLabel</name>
    <message>
        <location filename="../ui/restore_label.cpp" line="21"/>
        <source>Restore the value this field had when the actuator was selected</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>ResultPlotController</name>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="412"/>
        <source>The plot is not initialised.</source>
        <translation type="unfinished">图表尚未初始化。</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation type="obsolete">无法写入 %1。</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="455"/>
        <source>There is nothing to save.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="462"/>
        <location filename="../ui/result_plot_controller.cpp" line="527"/>
        <source>Could not write %1: %2</source>
        <translation type="unfinished">无法写入 %1：%2</translation>
    </message>
</context>
<context>
    <name>ResultsCardController</name>
    <message>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation type="vanished">%1 的格式不为此版本程序所识别（schema_version %2，应为 %3）。已显示可读取的数值，部分数值可能缺失。</translation>
    </message>
    <message>
        <source>missing</source>
        <translation type="vanished">缺失</translation>
    </message>
    <message>
        <source>This test has no %1.</source>
        <translation type="vanished">此测试没有 %1。</translation>
    </message>
    <message>
        <source>%1 could not be read.</source>
        <translation type="vanished">无法读取 %1。</translation>
    </message>
    <message>
        <source>Trajectory Response</source>
        <translation type="vanished">轨迹响应</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="136"/>
        <source>(interrupted)</source>
        <translation>（已中断）</translation>
    </message>
    <message>
        <source>Transient Response</source>
        <translation type="vanished">瞬态响应</translation>
    </message>
    <message>
        <source>Position</source>
        <translation type="vanished">位置</translation>
    </message>
    <message>
        <source>Velocity</source>
        <translation type="vanished">速度</translation>
    </message>
    <message>
        <source>Torque</source>
        <translation type="vanished">转矩</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="vanished">温度</translation>
    </message>
    <message>
        <source>Bus Voltage</source>
        <translation type="vanished">母线电压</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="266"/>
        <source>Loading...</source>
        <translation>加载中...</translation>
    </message>
    <message>
        <source>Position, %1</source>
        <translation type="vanished">位置，%1</translation>
    </message>
    <message>
        <source>Velocity, %1</source>
        <translation type="vanished">速度，%1</translation>
    </message>
    <message>
        <source>Torque, N%1m</source>
        <translation type="vanished">转矩，N%1m</translation>
    </message>
    <message>
        <source>Motor temperature</source>
        <translation type="vanished">电机温度</translation>
    </message>
    <message>
        <source>Temperature, %1C</source>
        <translation type="vanished">温度，%1C</translation>
    </message>
    <message>
        <source>Bus voltage</source>
        <translation type="vanished">母线电压</translation>
    </message>
    <message>
        <source>Bus voltage, V</source>
        <translation type="vanished">母线电压，V</translation>
    </message>
    <message>
        <source>t, s</source>
        <translation type="vanished">t，s</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation type="vanished">参考值</translation>
    </message>
    <message>
        <source>Torque (DYN-200)</source>
        <translation type="vanished">转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="257"/>
        <source>This test has nothing to plot.</source>
        <translation>此测试没有可显示的图表。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="282"/>
        <source>This test has no %1 data.</source>
        <translation>此测试没有%1数据。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="283"/>
        <source>This test has no data for %1.</source>
        <translation>此测试没有%1的数据。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="382"/>
        <source>The recording of this test is not loaded.</source>
        <translation>此测试的记录尚未加载。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="391"/>
        <source>Could not create the folder %1.</source>
        <translation>无法创建文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="413"/>
        <source>%1 could not be read: %2</source>
        <translation>无法读取 %1：%2</translation>
    </message>
</context>
<context>
    <name>SafetyMonitor</name>
    <message>
        <location filename="../control/safety_monitor.cpp" line="20"/>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation>%1温度 %2 °C 超过了 Preferences 中设置的上限 %3 °C。</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="51"/>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before starting.</source>
        <translation>执行器报告故障（is_fault = 1）。请在启动前清除故障。</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="55"/>
        <location filename="../control/safety_monitor.cpp" line="76"/>
        <source>Stator</source>
        <translation>定子</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="57"/>
        <location filename="../control/safety_monitor.cpp" line="80"/>
        <source>Microcontroller</source>
        <translation>微控制器</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="70"/>
        <source>The actuator reports a fault (is_fault = 1).</source>
        <translation>执行器报告故障（is_fault = 1）。</translation>
    </message>
</context>
<context>
    <name>SaveFileDialog</name>
    <message>
        <location filename="../savefiledialog.ui" line="14"/>
        <location filename="../savefiledialog.cpp" line="156"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="147"/>
        <source>Save Plot</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="22"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="148"/>
        <source>Browse</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="33"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="149"/>
        <source>Light</source>
        <translation type="unfinished">浅色</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="38"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="150"/>
        <source>Dark</source>
        <translation type="unfinished">深色</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="47"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="152"/>
        <source>PNG</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="52"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="153"/>
        <source>JPG</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="57"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="154"/>
        <source>SVG</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="62"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="155"/>
        <source>CSV</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="71"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="157"/>
        <source>Current Plot</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="76"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="158"/>
        <source>All Plots</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="84"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="160"/>
        <source>Theme</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="91"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="161"/>
        <source>Saving Data</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="98"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="162"/>
        <source>Save as</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="105"/>
        <location filename="../savefiledialog.cpp" line="130"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="163"/>
        <source>Address</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="112"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="164"/>
        <source>DPI</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="120"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="165"/>
        <source>72</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="125"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="166"/>
        <source>96</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="130"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="167"/>
        <source>150</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="135"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="168"/>
        <source>300</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="140"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="169"/>
        <source>600</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="56"/>
        <source>This build was compiled without the Qt SVG module.</source>
        <translation>此版本编译时未包含 Qt SVG 模块。</translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="130"/>
        <source>Folder</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="142"/>
        <source>Select Folder</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="157"/>
        <source>%1 files (*.%2)</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>TrajRespSession</name>
    <message>
        <location filename="../control/traj_response_session.cpp" line="134"/>
        <source>Reading the actuator registers...</source>
        <translation>正在读取执行器寄存器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="176"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>无法读取“%1”：%2</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="208"/>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation>执行器重启后未保留写入的值：%1。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="235"/>
        <source>Writing %1...</source>
        <translation>正在写入 %1……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="244"/>
        <source>Enabling the actuator...</source>
        <translation>正在启用执行器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="291"/>
        <source>Waiting for the actuator...</source>
        <translation>正在等待执行器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="315"/>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation>写入寄存器后执行器停止响应，正在等待其重启……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="329"/>
        <source>The actuator is back; checking the registers...</source>
        <translation>执行器已恢复，正在检查寄存器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="338"/>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation>写入寄存器后 %1 秒内执行器未恢复。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="391"/>
        <source>Releasing the actuator...</source>
        <translation>正在释放执行器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="405"/>
        <source>Restoring the registers...</source>
        <translation>正在恢复寄存器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="430"/>
        <source>Restoring the registers again...</source>
        <translation>正在再次恢复寄存器……</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="444"/>
        <source>%1

Values before the test: %2.</source>
        <translation>%1

测试前的值：%2。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="495"/>
        <source>The connection to the actuator was closed.</source>
        <translation>与执行器的连接已关闭。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="499"/>
        <source>The original registers were sent but not confirmed.</source>
        <translation>原始寄存器值已发送，但未得到确认。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="525"/>
        <source>Could not write the registers: %1</source>
        <translation>无法写入寄存器：%1</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="539"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="568"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>无法禁用执行器 (is_on)：%1</translation>
    </message>
</context>
<context>
    <name>TransientLoader</name>
    <message>
        <location filename="../ui/transient_loader.cpp" line="29"/>
        <source>This test has no %1.</source>
        <translation>此测试没有 %1。</translation>
    </message>
    <message>
        <location filename="../ui/transient_loader.cpp" line="33"/>
        <source>%1 could not be read.</source>
        <translation>无法读取 %1。</translation>
    </message>
</context>
<context>
    <name>freq_resp_view</name>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="48"/>
        <source>Frequency Response</source>
        <translation>频率响应</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="57"/>
        <source>Bode</source>
        <translation>伯德图</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="78"/>
        <source>Sin %1 Hz</source>
        <translation>正弦 %1 Hz</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="109"/>
        <source>f, Hz</source>
        <translation>f, Hz</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="110"/>
        <location filename="../ui/freq_resp_view.cpp" line="125"/>
        <source>Amplitude ratio</source>
        <translation>幅值比</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="111"/>
        <source>Phase, %1</source>
        <translation>相位, %1</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="146"/>
        <source>Phase</source>
        <translation>相位</translation>
    </message>
</context>
<context>
    <name>metric_names</name>
    <message>
        <location filename="../ui/metric_names.cpp" line="24"/>
        <source>Actuator model</source>
        <translation>执行器型号</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="25"/>
        <source>Node ID</source>
        <translation>节点 ID</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="26"/>
        <source>Gear ratio</source>
        <translation>减速比</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="27"/>
        <source>Torque constant before the test</source>
        <translation>测试前的转矩常数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="30"/>
        <source>Amplitude</source>
        <translation>幅值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="31"/>
        <source>Frequency</source>
        <translation>频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="32"/>
        <source>First frequency</source>
        <translation>起始频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="33"/>
        <source>Last frequency</source>
        <translation>终止频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="34"/>
        <source>Frequency step</source>
        <translation>频率步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="35"/>
        <source>First current</source>
        <translation>起始电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="36"/>
        <source>Last current</source>
        <translation>终止电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="37"/>
        <source>Current step</source>
        <translation>电流步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="38"/>
        <source>First brake voltage</source>
        <translation>起始制动电压</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="40"/>
        <source>Last brake voltage</source>
        <translation>终止制动电压</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="42"/>
        <source>Brake voltage step</source>
        <translation>制动电压步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="44"/>
        <source>Reference velocity</source>
        <translation>参考转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="46"/>
        <source>Periods</source>
        <translation>周期数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="47"/>
        <source>Reference value</source>
        <translation>参考量</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="48"/>
        <source>Trajectory form</source>
        <translation>轨迹形状</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="49"/>
        <location filename="../ui/metric_names.cpp" line="50"/>
        <source>Kp</source>
        <translation>Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="51"/>
        <location filename="../ui/metric_names.cpp" line="52"/>
        <source>Kd</source>
        <translation>Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="53"/>
        <source>Current loop Kp</source>
        <translation>电流环 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="54"/>
        <source>Current loop Kd</source>
        <translation>电流环 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="55"/>
        <source>Current loop Ki</source>
        <translation>电流环 Ki</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="56"/>
        <source>Torque constant</source>
        <translation>转矩常数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="57"/>
        <location filename="../ui/metric_names.cpp" line="63"/>
        <source>Torque constant (CW)</source>
        <translation>转矩常数（顺时针）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="59"/>
        <location filename="../ui/metric_names.cpp" line="65"/>
        <source>Torque constant (CCW)</source>
        <translation>转矩常数（逆时针）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="61"/>
        <location filename="../ui/metric_names.cpp" line="67"/>
        <source>Torque constant (mean)</source>
        <translation>转矩常数（平均）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="69"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="70"/>
        <source>Resonant peak</source>
        <translation>谐振峰值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="71"/>
        <source>Resonant frequency</source>
        <translation>谐振频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="73"/>
        <source>Phase margin</source>
        <translation>相位裕度</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="74"/>
        <location filename="../ui/metric_names.cpp" line="75"/>
        <source>Frequency at -90°</source>
        <translation>-90° 处频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="77"/>
        <source>Best Kp</source>
        <translation>最佳 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="78"/>
        <source>Best Kd</source>
        <translation>最佳 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="79"/>
        <source>Best bandwidth</source>
        <translation>最大带宽</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="80"/>
        <source>Overshoot</source>
        <translation>超调量</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="81"/>
        <source>Rise time</source>
        <translation>上升时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="82"/>
        <source>Settling time</source>
        <translation>调节时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="83"/>
        <source>Steady-state value</source>
        <translation>稳态值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="85"/>
        <source>Steady-state error</source>
        <translation>稳态误差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="87"/>
        <source>Peak</source>
        <translation>峰值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="88"/>
        <source>Peak time</source>
        <translation>峰值时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="89"/>
        <source>Amplitude ratio</source>
        <translation>幅值比</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="90"/>
        <source>Phase lag</source>
        <translation>相位滞后</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="91"/>
        <source>Time lag</source>
        <translation>时间滞后</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="93"/>
        <source>Velocity error</source>
        <translation>速度误差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="95"/>
        <location filename="../ui/metric_names.cpp" line="97"/>
        <source>No-load speed</source>
        <translation>空载转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="99"/>
        <source>No-load current</source>
        <translation>空载电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="100"/>
        <source>Rated speed</source>
        <translation>额定转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="101"/>
        <source>Rated torque</source>
        <translation>额定转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="102"/>
        <source>Rated current</source>
        <translation>额定电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="103"/>
        <source>Rated power</source>
        <translation>额定功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="104"/>
        <source>Max efficiency</source>
        <translation>最大效率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="105"/>
        <location filename="../ui/metric_names.cpp" line="107"/>
        <source>Max mechanical power</source>
        <translation>最大机械功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="108"/>
        <source>Stall torque</source>
        <translation>堵转转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="109"/>
        <source>Stall current</source>
        <translation>堵转电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="110"/>
        <source>Efficiency</source>
        <translation>效率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="111"/>
        <source>Heat losses</source>
        <translation>热损耗</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="112"/>
        <source>Mechanical power</source>
        <translation>机械功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="113"/>
        <source>Electric power</source>
        <translation>电功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="114"/>
        <location filename="../ui/metric_names.cpp" line="275"/>
        <source>Torque</source>
        <translation>转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="115"/>
        <location filename="../ui/metric_names.cpp" line="273"/>
        <source>Velocity</source>
        <translation>速度</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="116"/>
        <source>Current</source>
        <translation>电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="117"/>
        <source>Torque (DYN-200)</source>
        <translation>转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="118"/>
        <source>Interrupted</source>
        <translation>已中断</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="269"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="271"/>
        <source>Position + Velocity</source>
        <translation>位置 + 速度</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="293"/>
        <source>Square</source>
        <translation>方波</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="295"/>
        <source>Sine</source>
        <translation>正弦</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="297"/>
        <source>Triangle</source>
        <translation>三角波</translation>
    </message>
</context>
<context>
    <name>plot_export</name>
    <message>
        <location filename="../ui/plot_export.cpp" line="62"/>
        <source>The plot is not initialised.</source>
        <translation>图表尚未初始化。</translation>
    </message>
    <message>
        <location filename="../ui/plot_export.cpp" line="67"/>
        <source>This build cannot write SVG: the Qt SVG module was not available when it was compiled. Choose PNG or JPG instead.</source>
        <translation>此版本无法保存 SVG：编译时 Qt SVG 模块不可用。请改用 PNG 或 JPG。</translation>
    </message>
    <message>
        <location filename="../ui/plot_export.cpp" line="94"/>
        <source>Could not write %1.</source>
        <translation>无法写入 %1。</translation>
    </message>
</context>
<context>
    <name>storage</name>
    <message>
        <location filename="../storage/test_storage.cpp" line="25"/>
        <source>Could not create the folder %1.</source>
        <translation>无法创建文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../storage/test_storage.cpp" line="31"/>
        <source>Could not write %1: %2</source>
        <translation>无法写入 %1：%2</translation>
    </message>
    <message>
        <location filename="../storage/csv_reader.cpp" line="50"/>
        <location filename="../storage/test_index.cpp" line="179"/>
        <location filename="../storage/test_params.cpp" line="90"/>
        <source>Could not read %1: %2</source>
        <translation>无法读取 %1：%2</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="156"/>
        <source>&quot;%1&quot; cannot be used as a test name.</source>
        <translation>“%1”不能用作测试名称。</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="171"/>
        <source>A test folder named %1 already exists.</source>
        <translation>名为 %1 的测试文件夹已存在。</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="187"/>
        <source>Could not rename the folder %1.</source>
        <translation>无法重命名文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="206"/>
        <source>Could not update test_name in %1.</source>
        <translation>无法更新 %1 中的 test_name。</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="224"/>
        <source>Could not delete %1 completely.</source>
        <translation>无法完全删除 %1。</translation>
    </message>
    <message>
        <location filename="../storage/test_params.cpp" line="102"/>
        <location filename="../storage/test_params.cpp" line="134"/>
        <source>%1 is not valid YAML: %2</source>
        <translation>%1 不是有效的 YAML：%2</translation>
    </message>
    <message>
        <location filename="../storage/test_params.cpp" line="109"/>
        <source>%1 holds no test parameters.</source>
        <translation>%1 不包含测试参数。</translation>
    </message>
</context>
<context>
    <name>traj_resp_view</name>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="60"/>
        <location filename="../ui/traj_resp_view.cpp" line="295"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="62"/>
        <location filename="../ui/traj_resp_view.cpp" line="305"/>
        <source>Velocity</source>
        <translation>速度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="64"/>
        <location filename="../ui/traj_resp_view.cpp" line="315"/>
        <source>Torque</source>
        <translation>转矩</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="66"/>
        <source>Temperature</source>
        <translation>温度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="68"/>
        <source>Bus Voltage</source>
        <translation>母线电压</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="96"/>
        <source>Transient Response</source>
        <translation>瞬态响应</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="148"/>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation>%1 的格式不为此版本程序所识别（schema_version %2，应为 %3）。已显示可读取的数值，部分数值可能缺失。</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="156"/>
        <source>missing</source>
        <translation>缺失</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="279"/>
        <source>t, s</source>
        <translation>t，s</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="297"/>
        <source>Position, %1</source>
        <translation>位置，%1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="307"/>
        <source>Velocity, %1</source>
        <translation>速度，%1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="317"/>
        <source>Torque, N%1m</source>
        <translation>转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="321"/>
        <source>Motor temperature</source>
        <translation>电机温度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="323"/>
        <source>Temperature, %1C</source>
        <translation>温度，%1C</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="328"/>
        <source>Bus voltage</source>
        <translation>母线电压</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="330"/>
        <source>Bus voltage, V</source>
        <translation>母线电压，V</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="359"/>
        <source>Reference</source>
        <translation>参考值</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="370"/>
        <source>Torque (DYN-200)</source>
        <translation>转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="388"/>
        <source>Trajectory Response</source>
        <translation>轨迹响应</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="425"/>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation>只能比较波形相同（%1）的测试。</translation>
    </message>
</context>
</TS>
