<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
<context>
    <name>BenchLink</name>
    <message>
        <location filename="../transport/bench_link.cpp" line="99"/>
        <source>No CAN interface is selected for the testbench board.</source>
        <translation>未为试验台板选择 CAN 接口。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="129"/>
        <source>The Cyphal stack of the testbench bus reported an internal error.</source>
        <translation>试验台总线的 Cyphal 协议栈报告了内部错误。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="143"/>
        <source>Could not open CAN interface %1.</source>
        <translation>无法打开 CAN 接口 %1。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="261"/>
        <source>The testbench board (node %1) reports health %2.</source>
        <translation>试验台板（节点 %1）报告健康状态 %2。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="274"/>
        <source>The testbench board is not connected.</source>
        <translation>试验台板未连接。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="277"/>
        <source>No heartbeat from the testbench board (node %1) on %2.</source>
        <translation>在 %2 上未收到试验台板（节点 %1）的心跳。</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="282"/>
        <source>The testbench board sends no torque readings (subject %1).</source>
        <translation>试验台板未发送扭矩读数（subject %1）。</translation>
    </message>
</context>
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
        <source>Compare · %1</source>
        <translation type="vanished">比较 · %1</translation>
    </message>
    <message>
        <source>Trajectory Response</source>
        <translation type="vanished">轨迹响应</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation type="vanished">比较</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="246"/>
        <source>Select a test in the list to compare</source>
        <translation>请在列表中选择要比较的测试</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="266"/>
        <source>(interrupted)</source>
        <translation>（已中断）</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="307"/>
        <source>Metric</source>
        <translation>指标</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="309"/>
        <source>Difference</source>
        <translation>差值</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="513"/>
        <source>These tests have no plot in common.</source>
        <translation>这些测试没有共同的图表。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="576"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="583"/>
        <source>%1 — reference</source>
        <translation>%1 — 参考值</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="586"/>
        <source>%1 — DYN-200</source>
        <translation>%1 — DYN-200</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="597"/>
        <source>%1 has no %2 data.</source>
        <translation>测试 %1 没有%2数据。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="598"/>
        <source>%1 has no data for %2.</source>
        <translation>测试 %1 没有%2的数据。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="609"/>
        <source>Loading...</source>
        <translation>加载中...</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="724"/>
        <source>The recordings of these tests are not loaded.</source>
        <translation>这些测试的记录尚未加载。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="733"/>
        <source>Could not create the folder %1.</source>
        <translation>无法创建文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="764"/>
        <source>%1 could not be read.</source>
        <translation>无法读取 %1。</translation>
    </message>
</context>
<context>
    <name>ConfigManager</name>
    <message>
        <location filename="../ui/config_manager.cpp" line="390"/>
        <location filename="../ui/config_manager.cpp" line="529"/>
        <source>Cannot write %1: %2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="541"/>
        <source>Settings loaded.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="543"/>
        <source>No settings file found; defaults are in use.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="546"/>
        <source>Settings file could not be read; defaults are in use.</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>CyphalBridge</name>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="152"/>
        <source>The Cyphal stack reported an internal error.</source>
        <translation>Cyphal 协议栈报告了内部错误。</translation>
    </message>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="170"/>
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
        <location filename="../transport/drive_link.cpp" line="433"/>
        <source>These registers were not written: %1</source>
        <translation>以下寄存器未写入：%1</translation>
    </message>
    <message>
        <source>These registers were rejected by the actuator: %1</source>
        <translation type="vanished">驱动器拒绝了以下寄存器：%1</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="515"/>
        <source>These values were not sent because they do not fit the register: %1</source>
        <translation>以下值与寄存器不匹配，未发送：%1</translation>
    </message>
</context>
<context>
    <name>FreqRespSession</name>
    <message>
        <location filename="../control/freq_response_session.cpp" line="85"/>
        <source>Enabling the actuator...</source>
        <translation>正在启用执行器……</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="191"/>
        <source>Releasing the actuator...</source>
        <translation>正在释放执行器……</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="257"/>
        <source>The connection to the actuator was closed.</source>
        <translation>与执行器的连接已关闭。</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="278"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="290"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>无法禁用执行器 (is_on)：%1</translation>
    </message>
</context>
<context>
    <name>GetKtSession</name>
    <message>
        <location filename="../control/get_kt_session.cpp" line="41"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>扭矩传感器已停止发送数据，没有它无法进行测试。</translation>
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
        <translation type="unfinished">电流，A</translation>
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
        <location filename="../ui/live_plot_controller.cpp" line="694"/>
        <location filename="../ui/live_plot_controller.cpp" line="710"/>
        <source>The plot is not initialised.</source>
        <translation type="unfinished">图表尚未初始化。</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="717"/>
        <location filename="../ui/live_plot_controller.cpp" line="760"/>
        <source>Could not write %1: %2</source>
        <translation type="unfinished">无法写入 %1：%2</translation>
    </message>
</context>
<context>
    <name>LiveTestSession</name>
    <message>
        <location filename="../control/live_test_session.cpp" line="107"/>
        <source>The connection to the testbench board was lost while current was applied to the brake, so the brake state is unknown.</source>
        <translation>制动器通电时与试验台板的连接中断，制动器状态未知。</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="212"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="229"/>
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
        <location filename="../mainwindow.ui" line="45"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5001"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5003"/>
        <source>VBDrive Analyzer</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="55"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5004"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="72"/>
        <location filename="../mainwindow.ui" line="6663"/>
        <location filename="../mainwindow.cpp" line="5134"/>
        <location filename="../mainwindow.cpp" line="6067"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5005"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5377"/>
        <source>Connect</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="93"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5006"/>
        <source>Node ID:</source>
        <translation type="unfinished">节点 ID：</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5013"/>
        <source>Preferences</source>
        <translation type="unfinished">首选项</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="366"/>
        <location filename="../mainwindow.cpp" line="657"/>
        <location filename="../mainwindow.cpp" line="1069"/>
        <location filename="../mainwindow.cpp" line="1490"/>
        <source>Live Test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="346"/>
        <location filename="../mainwindow.ui" line="4274"/>
        <location filename="../mainwindow.cpp" line="367"/>
        <location filename="../mainwindow.cpp" line="3190"/>
        <location filename="../mainwindow.cpp" line="3197"/>
        <location filename="../mainwindow.cpp" line="3326"/>
        <location filename="../mainwindow.cpp" line="3343"/>
        <location filename="../mainwindow.cpp" line="3349"/>
        <location filename="../mainwindow.cpp" line="3397"/>
        <location filename="../mainwindow.cpp" line="6286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5019"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5247"/>
        <source>Get k_t</source>
        <translation>获取 k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="351"/>
        <location filename="../mainwindow.ui" line="4848"/>
        <location filename="../mainwindow.cpp" line="368"/>
        <location filename="../mainwindow.cpp" line="3624"/>
        <location filename="../mainwindow.cpp" line="3631"/>
        <location filename="../mainwindow.cpp" line="3729"/>
        <location filename="../mainwindow.cpp" line="3889"/>
        <location filename="../mainwindow.cpp" line="3906"/>
        <location filename="../mainwindow.cpp" line="3912"/>
        <location filename="../mainwindow.cpp" line="4009"/>
        <location filename="../mainwindow.cpp" line="6295"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5020"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5282"/>
        <source>Performance</source>
        <translation type="unfinished">性能</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="356"/>
        <location filename="../mainwindow.ui" line="5499"/>
        <location filename="../mainwindow.cpp" line="369"/>
        <location filename="../mainwindow.cpp" line="2785"/>
        <location filename="../mainwindow.cpp" line="2800"/>
        <location filename="../mainwindow.cpp" line="2915"/>
        <location filename="../mainwindow.cpp" line="2932"/>
        <location filename="../mainwindow.cpp" line="3002"/>
        <location filename="../mainwindow.cpp" line="6277"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5021"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5323"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="361"/>
        <location filename="../mainwindow.ui" line="917"/>
        <location filename="../mainwindow.ui" line="1587"/>
        <location filename="../mainwindow.cpp" line="370"/>
        <location filename="../mainwindow.cpp" line="2345"/>
        <location filename="../mainwindow.cpp" line="2360"/>
        <location filename="../mainwindow.cpp" line="2453"/>
        <location filename="../mainwindow.cpp" line="2469"/>
        <location filename="../mainwindow.cpp" line="2525"/>
        <location filename="../mainwindow.cpp" line="6268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5022"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5060"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5090"/>
        <source>Frequency Response</source>
        <translation>频率响应</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="366"/>
        <location filename="../mainwindow.ui" line="2395"/>
        <location filename="../mainwindow.cpp" line="371"/>
        <location filename="../mainwindow.cpp" line="1840"/>
        <location filename="../mainwindow.cpp" line="1853"/>
        <location filename="../mainwindow.cpp" line="1857"/>
        <location filename="../mainwindow.cpp" line="2061"/>
        <location filename="../mainwindow.cpp" line="2077"/>
        <location filename="../mainwindow.cpp" line="2084"/>
        <location filename="../mainwindow.cpp" line="2090"/>
        <location filename="../mainwindow.cpp" line="2141"/>
        <location filename="../mainwindow.cpp" line="6259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5023"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5135"/>
        <source>Trajectory Response</source>
        <translation>轨迹响应</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="316"/>
        <location filename="../mainwindow.ui" line="1571"/>
        <location filename="../mainwindow.ui" line="2379"/>
        <location filename="../mainwindow.ui" line="4258"/>
        <location filename="../mainwindow.ui" line="4832"/>
        <location filename="../mainwindow.ui" line="5483"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5016"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5089"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5134"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5281"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5322"/>
        <source>NEW TEST</source>
        <translation>新测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="335"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5018"/>
        <source>RECENT RESULTS</source>
        <translation>最近结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="375"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5027"/>
        <source>Name</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="380"/>
        <location filename="../mainwindow.ui" line="514"/>
        <location filename="../mainwindow.ui" line="1012"/>
        <location filename="../mainwindow.ui" line="1181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5026"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5036"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5065"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5071"/>
        <source>Date</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="534"/>
        <location filename="../mainwindow.ui" line="1038"/>
        <location filename="../mainwindow.ui" line="1201"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5037"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5066"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5072"/>
        <source>Time</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="432"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5030"/>
        <source>Step Response</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="115"/>
        <location filename="../mainwindow.ui" line="474"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5007"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5034"/>
        <source>Model</source>
        <translation>型号</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="494"/>
        <location filename="../mainwindow.ui" line="1898"/>
        <location filename="../mainwindow.ui" line="2563"/>
        <location filename="../mainwindow.ui" line="4323"/>
        <location filename="../mainwindow.ui" line="4953"/>
        <location filename="../mainwindow.ui" line="5584"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5035"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5105"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5143"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5249"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5289"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5327"/>
        <source>Test Name</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="554"/>
        <location filename="../mainwindow.ui" line="1068"/>
        <location filename="../mainwindow.ui" line="1231"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5038"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5067"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5073"/>
        <source>Comment:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="561"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5039"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="594"/>
        <location filename="../mainwindow.ui" line="1289"/>
        <location filename="../mainwindow.ui" line="1603"/>
        <location filename="../mainwindow.ui" line="2411"/>
        <location filename="../mainwindow.ui" line="4290"/>
        <location filename="../mainwindow.ui" line="4864"/>
        <location filename="../mainwindow.ui" line="5515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5041"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5075"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5091"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5136"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5248"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5324"/>
        <source>Conditions</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2607"/>
        <location filename="../mainwindow.ui" line="3600"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5147"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5201"/>
        <source>Frequency</source>
        <translation type="unfinished">频率</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5150"/>
        <source>Square</source>
        <translation type="unfinished">方波</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="638"/>
        <location filename="../mainwindow.ui" line="1323"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5042"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5076"/>
        <source>Numerical Results</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="707"/>
        <location filename="../mainwindow.ui" line="1366"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5047"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5077"/>
        <source>Plot Type:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="730"/>
        <location filename="../mainwindow.ui" line="1402"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5048"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5078"/>
        <source>Data:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1723"/>
        <location filename="../mainwindow.ui" line="2310"/>
        <location filename="../mainwindow.ui" line="2751"/>
        <location filename="../mainwindow.ui" line="3168"/>
        <location filename="../mainwindow.ui" line="3362"/>
        <location filename="../mainwindow.ui" line="3705"/>
        <location filename="../mainwindow.ui" line="4064"/>
        <location filename="../mainwindow.ui" line="4721"/>
        <location filename="../mainwindow.ui" line="5377"/>
        <location filename="../mainwindow.ui" line="5866"/>
        <location filename="../mainwindow.ui" line="6472"/>
        <location filename="../mainwindow.cpp" line="210"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5097"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5129"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5155"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5179"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5190"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5206"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5225"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5274"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5316"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5372"/>
        <source>Position</source>
        <translation type="unfinished">位置</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1743"/>
        <location filename="../mainwindow.ui" line="2315"/>
        <location filename="../mainwindow.ui" line="2761"/>
        <location filename="../mainwindow.ui" line="3173"/>
        <location filename="../mainwindow.ui" line="3395"/>
        <location filename="../mainwindow.ui" line="3718"/>
        <location filename="../mainwindow.ui" line="4069"/>
        <location filename="../mainwindow.ui" line="4726"/>
        <location filename="../mainwindow.ui" line="5382"/>
        <location filename="../mainwindow.ui" line="5886"/>
        <location filename="../mainwindow.ui" line="6477"/>
        <location filename="../mainwindow.cpp" line="212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5099"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5130"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5156"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5180"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5192"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5207"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5226"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5275"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5317"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5348"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5373"/>
        <source>Velocity</source>
        <translation type="unfinished">速度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1753"/>
        <location filename="../mainwindow.ui" line="2320"/>
        <location filename="../mainwindow.ui" line="2771"/>
        <location filename="../mainwindow.ui" line="3178"/>
        <location filename="../mainwindow.ui" line="3428"/>
        <location filename="../mainwindow.ui" line="3728"/>
        <location filename="../mainwindow.ui" line="4074"/>
        <location filename="../mainwindow.ui" line="4731"/>
        <location filename="../mainwindow.ui" line="5387"/>
        <location filename="../mainwindow.ui" line="6482"/>
        <location filename="../mainwindow.cpp" line="214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5100"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5131"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5157"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5208"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5227"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5276"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5318"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5374"/>
        <source>Torque</source>
        <translation type="unfinished">转矩</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">温度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="149"/>
        <location filename="../mainwindow.cpp" line="224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5008"/>
        <source>Bus Voltage</source>
        <translation type="unfinished">母线电压</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="657"/>
        <location filename="../mainwindow.cpp" line="4552"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5043"/>
        <source>Run Again</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="664"/>
        <location filename="../mainwindow.cpp" line="4879"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5044"/>
        <source>Compare</source>
        <translation type="unfinished">比较</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="767"/>
        <location filename="../mainwindow.ui" line="1432"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5049"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5079"/>
        <source>Save As…</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="684"/>
        <location filename="../mainwindow.cpp" line="4783"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5045"/>
        <source>Write k_t</source>
        <translation>写入 k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="982"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5064"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1081"/>
        <location filename="../mainwindow.ui" line="1244"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5068"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5074"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1118"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5069"/>
        <source>VS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1151"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5070"/>
        <source>Test 2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1630"/>
        <location filename="../mainwindow.ui" line="1662"/>
        <location filename="../mainwindow.ui" line="1805"/>
        <location filename="../mainwindow.ui" line="2481"/>
        <location filename="../mainwindow.ui" line="3607"/>
        <location filename="../mainwindow.ui" line="5717"/>
        <location filename="../mainwindow.ui" line="5756"/>
        <location filename="../mainwindow.ui" line="5809"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5092"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5093"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5103"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5139"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5202"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5335"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5338"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5343"/>
        <source> Hz</source>
        <translation type="unfinished"> Hz</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1700"/>
        <location filename="../mainwindow.ui" line="2570"/>
        <location filename="../mainwindow.ui" line="3567"/>
        <location filename="../mainwindow.ui" line="5796"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5094"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5144"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5199"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5342"/>
        <source>Amplitude</source>
        <translation type="unfinished">幅值</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1707"/>
        <location filename="../mainwindow.ui" line="2556"/>
        <location filename="../mainwindow.ui" line="4343"/>
        <location filename="../mainwindow.ui" line="4927"/>
        <location filename="../mainwindow.ui" line="5704"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5095"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5142"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5251"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5287"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5334"/>
        <source>Comment</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1714"/>
        <location filename="../mainwindow.ui" line="2743"/>
        <location filename="../mainwindow.ui" line="5857"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5096"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5154"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5345"/>
        <source>Reference Value</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1733"/>
        <location filename="../mainwindow.ui" line="5876"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5098"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5347"/>
        <source>Position + Velocity</source>
        <translation type="unfinished">位置 + 速度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1785"/>
        <location filename="../mainwindow.ui" line="2474"/>
        <location filename="../mainwindow.ui" line="3461"/>
        <location filename="../mainwindow.ui" line="3633"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5101"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5138"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5196"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5203"/>
        <source>Kp</source>
        <translation type="unfinished">Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1798"/>
        <location filename="../mainwindow.ui" line="2577"/>
        <location filename="../mainwindow.ui" line="3491"/>
        <location filename="../mainwindow.ui" line="3663"/>
        <location filename="../mainwindow.ui" line="4910"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5102"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5145"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5197"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5204"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5285"/>
        <source>Kd</source>
        <translation type="unfinished">Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1866"/>
        <location filename="../mainwindow.ui" line="2711"/>
        <location filename="../mainwindow.ui" line="3369"/>
        <location filename="../mainwindow.ui" line="3574"/>
        <location filename="../mainwindow.ui" line="5675"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5104"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5153"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5191"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5200"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5332"/>
        <source> rad</source>
        <translation type="unfinished"> rad</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1940"/>
        <location filename="../mainwindow.ui" line="5623"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5106"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5329"/>
        <source>First Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1953"/>
        <location filename="../mainwindow.ui" line="3254"/>
        <location filename="../mainwindow.ui" line="4426"/>
        <location filename="../mainwindow.ui" line="4977"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5107"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5185"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5256"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5292"/>
        <source>Step</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1966"/>
        <location filename="../mainwindow.ui" line="5591"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5108"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5328"/>
        <source>Last Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1979"/>
        <location filename="../mainwindow.ui" line="2844"/>
        <location filename="../mainwindow.ui" line="5574"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5109"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5160"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5326"/>
        <source>Signal</source>
        <translation>信号</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1989"/>
        <location filename="../mainwindow.ui" line="2854"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5110"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5161"/>
        <source>Position controller</source>
        <translation>位置控制器</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2073"/>
        <location filename="../mainwindow.ui" line="2948"/>
        <location filename="../mainwindow.ui" line="6170"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5112"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5164"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5351"/>
        <source>Preview</source>
        <translation>预览</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2117"/>
        <location filename="../mainwindow.ui" line="2992"/>
        <location filename="../mainwindow.ui" line="4528"/>
        <location filename="../mainwindow.ui" line="5184"/>
        <location filename="../mainwindow.ui" line="6214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5113"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5165"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5258"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5300"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5352"/>
        <source>Running Test...</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2157"/>
        <location filename="../mainwindow.ui" line="6252"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5114"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5353"/>
        <source>Current Frequency:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2164"/>
        <location filename="../mainwindow.ui" line="4575"/>
        <location filename="../mainwindow.ui" line="5231"/>
        <location filename="../mainwindow.ui" line="6259"/>
        <location filename="../mainwindow.ui" line="6290"/>
        <location filename="../mainwindow.ui" line="6314"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5115"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5260"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5302"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5354"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5359"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2174"/>
        <location filename="../mainwindow.ui" line="6269"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5116"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5355"/>
        <source>Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2188"/>
        <location filename="../mainwindow.ui" line="3083"/>
        <location filename="../mainwindow.ui" line="4599"/>
        <location filename="../mainwindow.ui" line="5255"/>
        <location filename="../mainwindow.ui" line="6364"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5118"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5172"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5305"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5363"/>
        <source>Position:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2195"/>
        <location filename="../mainwindow.ui" line="3052"/>
        <location filename="../mainwindow.ui" line="4606"/>
        <location filename="../mainwindow.ui" line="5262"/>
        <location filename="../mainwindow.ui" line="6412"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5119"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5168"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5264"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5306"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5369"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2205"/>
        <location filename="../mainwindow.ui" line="3076"/>
        <location filename="../mainwindow.ui" line="4616"/>
        <location filename="../mainwindow.ui" line="5272"/>
        <location filename="../mainwindow.ui" line="6371"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5120"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5171"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5265"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5307"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5364"/>
        <source>rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2212"/>
        <location filename="../mainwindow.ui" line="3090"/>
        <location filename="../mainwindow.ui" line="4623"/>
        <location filename="../mainwindow.ui" line="5279"/>
        <location filename="../mainwindow.ui" line="6357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5121"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5173"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5266"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5308"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5362"/>
        <source>Velocity:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2219"/>
        <location filename="../mainwindow.ui" line="3032"/>
        <location filename="../mainwindow.ui" line="4630"/>
        <location filename="../mainwindow.ui" line="5286"/>
        <location filename="../mainwindow.ui" line="6378"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5122"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5166"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5267"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5309"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5365"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2229"/>
        <location filename="../mainwindow.ui" line="3062"/>
        <location filename="../mainwindow.ui" line="4640"/>
        <location filename="../mainwindow.ui" line="5296"/>
        <location filename="../mainwindow.ui" line="6350"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5123"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5169"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5310"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5361"/>
        <source>rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2236"/>
        <location filename="../mainwindow.ui" line="3097"/>
        <location filename="../mainwindow.ui" line="4647"/>
        <location filename="../mainwindow.ui" line="5303"/>
        <location filename="../mainwindow.ui" line="6405"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5124"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5174"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5269"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5368"/>
        <source>Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2243"/>
        <location filename="../mainwindow.ui" line="3042"/>
        <location filename="../mainwindow.ui" line="4654"/>
        <location filename="../mainwindow.ui" line="5310"/>
        <location filename="../mainwindow.ui" line="6388"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5125"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5167"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5270"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5366"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2253"/>
        <location filename="../mainwindow.ui" line="3104"/>
        <location filename="../mainwindow.ui" line="4664"/>
        <location filename="../mainwindow.ui" line="5320"/>
        <location filename="../mainwindow.ui" line="6398"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5126"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5175"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5271"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5367"/>
        <source>N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2286"/>
        <location filename="../mainwindow.ui" line="3144"/>
        <location filename="../mainwindow.ui" line="4040"/>
        <location filename="../mainwindow.ui" line="4697"/>
        <location filename="../mainwindow.ui" line="5353"/>
        <location filename="../mainwindow.ui" line="6448"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5128"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5178"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5273"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5315"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5371"/>
        <source>Live Signal</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4394"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5254"/>
        <source>First Current</source>
        <translation>起始电流</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4362"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5252"/>
        <source>Last Current</source>
        <translation>终止电流</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4568"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5259"/>
        <source>Set Current:</source>
        <translation>设定电流：</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4917"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5286"/>
        <source>Stages</source>
        <translation>阶段</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4960"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5290"/>
        <source>No-load</source>
        <translation>空载</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5056"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5299"/>
        <source>Loaded</source>
        <translation>负载</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5022"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5295"/>
        <source>Stall</source>
        <translation>堵转</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6670"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5378"/>
        <source>Open last result</source>
        <translation>打开最近的结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6717"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5380"/>
        <source>TESTBENCH</source>
        <translation>测试台</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6742"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5381"/>
        <source>CAN interface</source>
        <translation>CAN 接口</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6756"/>
        <location filename="../mainwindow.ui" line="6784"/>
        <location filename="../mainwindow.ui" line="6812"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5382"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5384"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5386"/>
        <source>Configure…</source>
        <translation>配置…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6770"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5383"/>
        <source>Actuator</source>
        <translation>执行器</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6798"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5385"/>
        <source>Testbench</source>
        <translation>测试台</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2003"/>
        <location filename="../mainwindow.ui" line="2878"/>
        <location filename="../mainwindow.ui" line="4791"/>
        <location filename="../mainwindow.ui" line="5442"/>
        <location filename="../mainwindow.ui" line="6100"/>
        <location filename="../mainwindow.cpp" line="2193"/>
        <location filename="../mainwindow.cpp" line="2585"/>
        <location filename="../mainwindow.cpp" line="3063"/>
        <location filename="../mainwindow.cpp" line="3448"/>
        <location filename="../mainwindow.cpp" line="4105"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5111"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5163"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5279"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5320"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5350"/>
        <source>Run Test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2438"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5137"/>
        <source>Periods</source>
        <translation type="unfinished">周期数</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="251"/>
        <location filename="../mainwindow.ui" line="2542"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5011"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5140"/>
        <source>k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5010"/>
        <source>MCU Temp</source>
        <translation>MCU 温度</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="422"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5029"/>
        <source>RESULT</source>
        <translation>结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="901"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5059"/>
        <source>COMPARE</source>
        <translation>对比</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2549"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5141"/>
        <source>I_Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2600"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5146"/>
        <source>I_Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2614"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5148"/>
        <source>I_Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2653"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5149"/>
        <source>Trajectory Form</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2672"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5151"/>
        <source>Sine</source>
        <translation type="unfinished">正弦</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2682"/>
        <location filename="../mainwindow.ui" line="3287"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5152"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5188"/>
        <source>Triangle</source>
        <translation type="unfinished">三角波</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2825"/>
        <location filename="../mainwindow.ui" line="3861"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5159"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5215"/>
        <source> N·m/A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2864"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5162"/>
        <source>Drive registers</source>
        <translation>驱动器寄存器</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3233"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5184"/>
        <source>Trajectory</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3267"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5186"/>
        <source>Sin</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3277"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5187"/>
        <source>Square</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3335"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5189"/>
        <source>Step Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3402"/>
        <location filename="../mainwindow.ui" line="4891"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5193"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5284"/>
        <source> rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3435"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5195"/>
        <source> N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3543"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5198"/>
        <source>Trajectory Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2783"/>
        <location filename="../mainwindow.ui" line="3693"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5158"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5205"/>
        <source>+derivative</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3760"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5209"/>
        <source>Brake</source>
        <translation>制动器</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3833"/>
        <location filename="../mainwindow.cpp" line="1508"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5212"/>
        <source>Run</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3842"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5213"/>
        <source>Registers</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3848"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5214"/>
        <source>Torque const</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3880"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5216"/>
        <source>Current Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3909"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5217"/>
        <source>Current Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3938"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5218"/>
        <source>Current Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3967"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5219"/>
        <source>Write</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3974"/>
        <location filename="../mainwindow.ui" line="3981"/>
        <location filename="../mainwindow.ui" line="3988"/>
        <location filename="../mainwindow.ui" line="3995"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5220"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5221"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5222"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5223"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4079"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5228"/>
        <source>Ext Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4084"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5229"/>
        <source>Ext Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="183"/>
        <location filename="../mainwindow.ui" line="4089"/>
        <location filename="../mainwindow.ui" line="4736"/>
        <location filename="../mainwindow.cpp" line="222"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5009"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5230"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5277"/>
        <source>Motor Temp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4111"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5233"/>
        <source>Play/Pause Plot Data</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4131"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5236"/>
        <source>Save Plot</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="794"/>
        <location filename="../mainwindow.ui" line="1473"/>
        <location filename="../mainwindow.ui" line="4158"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5050"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5080"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5237"/>
        <source>X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Select test…</source>
        <translation type="vanished">选择测试…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="463"/>
        <location filename="../mainwindow.ui" line="948"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5032"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5062"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="801"/>
        <location filename="../mainwindow.ui" line="822"/>
        <location filename="../mainwindow.ui" line="843"/>
        <location filename="../mainwindow.ui" line="864"/>
        <location filename="../mainwindow.ui" line="1480"/>
        <location filename="../mainwindow.ui" line="1501"/>
        <location filename="../mainwindow.ui" line="1522"/>
        <location filename="../mainwindow.ui" line="1543"/>
        <location filename="../mainwindow.ui" line="4165"/>
        <location filename="../mainwindow.ui" line="4186"/>
        <location filename="../mainwindow.ui" line="4207"/>
        <location filename="../mainwindow.ui" line="4228"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5051"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5053"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5055"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5057"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5081"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5083"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5085"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5087"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5238"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5240"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5242"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5244"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="815"/>
        <location filename="../mainwindow.ui" line="1494"/>
        <location filename="../mainwindow.ui" line="4179"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5052"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5082"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5239"/>
        <source>Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="836"/>
        <location filename="../mainwindow.ui" line="1515"/>
        <location filename="../mainwindow.ui" line="4200"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5054"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5084"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5241"/>
        <source>Dist X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="857"/>
        <location filename="../mainwindow.ui" line="1536"/>
        <location filename="../mainwindow.ui" line="4221"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5056"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5086"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5243"/>
        <source>Dist Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3779"/>
        <location filename="../mainwindow.ui" line="4369"/>
        <location filename="../mainwindow.ui" line="4401"/>
        <location filename="../mainwindow.ui" line="4433"/>
        <location filename="../mainwindow.ui" line="4934"/>
        <location filename="../mainwindow.ui" line="4984"/>
        <location filename="../mainwindow.ui" line="5003"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5211"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5253"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5255"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5257"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5294"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5042"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5297"/>
        <source>Last Ext Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5035"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5296"/>
        <source>First Ext Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4970"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5291"/>
        <source>Ref Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5301"/>
        <source>External Current:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4585"/>
        <location filename="../mainwindow.ui" line="5241"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5261"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5303"/>
        <source>A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5743"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5337"/>
        <source>First Kd</source>
        <translation type="unfinished">起始 Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5775"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5339"/>
        <source>First Kp</source>
        <translation type="unfinished">起始 Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5331"/>
        <source>Step Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5782"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5340"/>
        <source>Last Kd</source>
        <translation type="unfinished">结束 Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5789"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5341"/>
        <source>Last Kp</source>
        <translation type="unfinished">结束 Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5736"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5336"/>
        <source>Step Frequency</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5630"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5330"/>
        <source>Kp sweep</source>
        <translation>Kp 扫描</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5850"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5344"/>
        <source>Step Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5694"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5333"/>
        <source>Kd sweep</source>
        <translation>Kd 扫描</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5356"/>
        <source>Current Kp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6307"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5358"/>
        <source>Current Kd:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6603"/>
        <location filename="../mainwindow.cpp" line="5915"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5376"/>
        <source>No actuator connected</source>
        <translation>未连接执行器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="216"/>
        <source>Torque (DYN-200)</source>
        <translation type="unfinished">转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="218"/>
        <source>Velocity (DYN-200)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3766"/>
        <location filename="../mainwindow.cpp" line="220"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5210"/>
        <source>Current</source>
        <translation type="unfinished">电流</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="660"/>
        <source>Live Test was stopped: %1</source>
        <translation>Live Test 已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="664"/>
        <source>Live Test stopped</source>
        <translation>Live Test 已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="690"/>
        <location filename="../mainwindow.cpp" line="4830"/>
        <source>No file was selected.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="714"/>
        <location filename="../mainwindow.cpp" line="4837"/>
        <source>Saved to %1.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="716"/>
        <location filename="../mainwindow.cpp" line="4815"/>
        <location filename="../mainwindow.cpp" line="4839"/>
        <source>Save plot</source>
        <translation>保存图表</translation>
    </message>
    <message>
        <source>Connect an actuator to open Live Test.</source>
        <translation type="vanished">请先连接执行器再打开 Live Test。</translation>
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
        <location filename="../mainwindow.cpp" line="1511"/>
        <source>Starting...</source>
        <translation>正在启动……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1514"/>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1517"/>
        <location filename="../mainwindow.cpp" line="2195"/>
        <location filename="../mainwindow.cpp" line="2587"/>
        <location filename="../mainwindow.cpp" line="3065"/>
        <location filename="../mainwindow.cpp" line="3450"/>
        <location filename="../mainwindow.cpp" line="4108"/>
        <source>Stopping...</source>
        <translation>正在停止……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1638"/>
        <source>No changes to write.</source>
        <translation>没有需要写入的更改。</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1643"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>正在写入 %n 个寄存器；在执行器确认之前 Run 不可用。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1661"/>
        <source>Some registers were not written</source>
        <translation>部分寄存器未写入</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1674"/>
        <source>Registers written.</source>
        <translation>寄存器已写入。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1692"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>制动器未连接：测试台板无响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1700"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>DYN-200 扭矩传感器未连接：测试台板无响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1778"/>
        <location filename="../mainwindow.cpp" line="2301"/>
        <location filename="../mainwindow.cpp" line="2686"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>幅值必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1780"/>
        <location filename="../mainwindow.cpp" line="2304"/>
        <location filename="../mainwindow.cpp" line="2688"/>
        <source>The frequency must be greater than zero.</source>
        <translation>频率必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1904"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>执行器没有发送遥测数据（voltbro.foc.State），测试将无法记录任何数据。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1910"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>轴正在以 %1 rad/s 的速度旋转。请等待轴停止后再开始测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1924"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>轴当前位于 %1 %2。位置参考从零开始，因此测试开始时执行器会将轴移动到零位。

是否开始测试？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1963"/>
        <source>%1 h %2 min</source>
        <translation>%1 小时 %2 分钟</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1964"/>
        <source>%1 min %2 s</source>
        <translation>%1 分钟 %2 秒</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1965"/>
        <source>%1 s</source>
        <translation>%1 秒</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1978"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>测试预计耗时约 %1，超过 Preferences 中设置的 %n 分钟。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1982"/>
        <source>Start the test?</source>
        <translation>开始测试？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1983"/>
        <location filename="../mainwindow.cpp" line="3763"/>
        <source>Continue</source>
        <translation>继续</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1995"/>
        <location filename="../mainwindow.cpp" line="2395"/>
        <location filename="../mainwindow.cpp" line="2837"/>
        <location filename="../mainwindow.cpp" line="3254"/>
        <location filename="../mainwindow.cpp" line="3816"/>
        <source>Preparing...</source>
        <translation>正在准备……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1998"/>
        <location filename="../mainwindow.cpp" line="2398"/>
        <location filename="../mainwindow.cpp" line="2840"/>
        <location filename="../mainwindow.cpp" line="3257"/>
        <location filename="../mainwindow.cpp" line="3819"/>
        <source>Finishing...</source>
        <translation>正在结束……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2045"/>
        <source>Running: period %1/%2</source>
        <translation>运行中：第 %1/%2 个周期</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2054"/>
        <location filename="../mainwindow.cpp" line="2446"/>
        <location filename="../mainwindow.cpp" line="2908"/>
        <location filename="../mainwindow.cpp" line="3319"/>
        <source>Cancelled.</source>
        <translation>已取消。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2057"/>
        <location filename="../mainwindow.cpp" line="2449"/>
        <location filename="../mainwindow.cpp" line="2911"/>
        <location filename="../mainwindow.cpp" line="3322"/>
        <source>The test did not start.</source>
        <translation>测试未能启动。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2062"/>
        <location filename="../mainwindow.cpp" line="2454"/>
        <location filename="../mainwindow.cpp" line="2915"/>
        <location filename="../mainwindow.cpp" line="3326"/>
        <source>The test did not start: %1</source>
        <translation>测试未能启动：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2078"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>kt、kp、ki 和 kd 的原始值可能未被写回：%1

请在 Live Test 面板中检查。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2094"/>
        <location filename="../mainwindow.cpp" line="2474"/>
        <location filename="../mainwindow.cpp" line="2939"/>
        <location filename="../mainwindow.cpp" line="3354"/>
        <location filename="../mainwindow.cpp" line="3958"/>
        <source>Stopped.</source>
        <translation>已停止。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2095"/>
        <location filename="../mainwindow.cpp" line="2475"/>
        <location filename="../mainwindow.cpp" line="2940"/>
        <location filename="../mainwindow.cpp" line="3355"/>
        <location filename="../mainwindow.cpp" line="3958"/>
        <source>Stopped: %1</source>
        <translation>已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2099"/>
        <source>Trajectory Response stopped</source>
        <translation>轨迹响应已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1940"/>
        <source>The test was stopped before the end.</source>
        <translation>测试在结束前被停止。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1858"/>
        <source>The torque sensor is not connected, so the torque_dyno column will be empty.

%1

Start the test anyway?</source>
        <translation>扭矩传感器未连接，torque_dyno 列将为空。

%1

仍要开始测试吗？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1941"/>
        <source>The test was stopped: %1</source>
        <translation>测试已停止：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1942"/>
        <source>Save the data collected so far?</source>
        <translation>是否保存已采集的数据？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2100"/>
        <location filename="../mainwindow.cpp" line="2480"/>
        <location filename="../mainwindow.cpp" line="2944"/>
        <location filename="../mainwindow.cpp" line="3359"/>
        <location filename="../mainwindow.cpp" line="3962"/>
        <source>Stopped; the data were discarded.</source>
        <translation>已停止，数据已丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2119"/>
        <location filename="../mainwindow.cpp" line="2497"/>
        <location filename="../mainwindow.cpp" line="2958"/>
        <location filename="../mainwindow.cpp" line="3377"/>
        <location filename="../mainwindow.cpp" line="3977"/>
        <source>Calculating...</source>
        <translation>正在计算……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2127"/>
        <location filename="../mainwindow.cpp" line="2510"/>
        <location filename="../mainwindow.cpp" line="2982"/>
        <location filename="../mainwindow.cpp" line="3383"/>
        <location filename="../mainwindow.cpp" line="3984"/>
        <source>Saving...</source>
        <translation>正在保存……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2140"/>
        <location filename="../mainwindow.cpp" line="2524"/>
        <location filename="../mainwindow.cpp" line="3001"/>
        <location filename="../mainwindow.cpp" line="3396"/>
        <location filename="../mainwindow.cpp" line="4008"/>
        <source>The test could not be saved.</source>
        <translation>无法保存测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2142"/>
        <location filename="../mainwindow.cpp" line="2526"/>
        <location filename="../mainwindow.cpp" line="3003"/>
        <location filename="../mainwindow.cpp" line="3398"/>
        <location filename="../mainwindow.cpp" line="4010"/>
        <source>The test could not be saved: %1</source>
        <translation>无法保存测试：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2144"/>
        <location filename="../mainwindow.cpp" line="2531"/>
        <location filename="../mainwindow.cpp" line="3008"/>
        <location filename="../mainwindow.cpp" line="3407"/>
        <location filename="../mainwindow.cpp" line="4025"/>
        <source>Done: %1</source>
        <translation>完成：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2145"/>
        <location filename="../mainwindow.cpp" line="2549"/>
        <location filename="../mainwindow.cpp" line="3027"/>
        <location filename="../mainwindow.cpp" line="3420"/>
        <location filename="../mainwindow.cpp" line="4049"/>
        <source>Test saved to %1.</source>
        <translation>测试已保存到 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2196"/>
        <location filename="../mainwindow.cpp" line="2588"/>
        <location filename="../mainwindow.cpp" line="3066"/>
        <location filename="../mainwindow.cpp" line="3451"/>
        <location filename="../mainwindow.cpp" line="4109"/>
        <source>Stop Test</source>
        <translation>停止测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2199"/>
        <location filename="../mainwindow.cpp" line="2591"/>
        <location filename="../mainwindow.cpp" line="3069"/>
        <location filename="../mainwindow.cpp" line="3454"/>
        <location filename="../mainwindow.cpp" line="4075"/>
        <location filename="../mainwindow.cpp" line="4112"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2308"/>
        <location filename="../mainwindow.cpp" line="2691"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>终止频率不能低于起始频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2310"/>
        <location filename="../mainwindow.cpp" line="2693"/>
        <location filename="../mainwindow.cpp" line="2702"/>
        <location filename="../mainwindow.cpp" line="2707"/>
        <location filename="../mainwindow.cpp" line="3157"/>
        <location filename="../mainwindow.cpp" line="3554"/>
        <source>The step must be greater than zero.</source>
        <translation>步长必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2435"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>步骤 %1/%2：%3 Hz</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2479"/>
        <source>Frequency Response stopped</source>
        <translation>频率响应已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2536"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>带宽高于测试的最高频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2540"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>带宽低于测试的最低频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2543"/>
        <source>No frequency could be measured.</source>
        <translation>未能测得任何频率。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2700"/>
        <source>The last Kp must not be below the first one.</source>
        <translation>终止 Kp 不能低于起始 Kp。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2705"/>
        <source>The last Kd must not be below the first one.</source>
        <translation>终止 Kd 不能低于起始 Kd。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2715"/>
        <source>The grid has %1 pairs of gains; at most %2 can be run. Make the Kp or Kd step larger.</source>
        <translation>网格中有 %1 组增益，最多只能运行 %2 组。请增大 Kp 或 Kd 的步长。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2885"/>
        <source>Kp %1, Kd %2 — %3 Hz (pair %4/%5)</source>
        <translation>Kp %1，Kd %2 — %3 Hz（第 %4/%5 组）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2943"/>
        <source>Bandwidth stopped</source>
        <translation>带宽测试已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3012"/>
        <source>Best: Kp %1, Kd %2 — %3 Hz</source>
        <translation>最佳：Kp %1，Kd %2 — %3 Hz</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3017"/>
        <source>No bandwidth could be determined.</source>
        <translation>未能确定任何一组的带宽。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3151"/>
        <source>The current must be greater than zero.</source>
        <translation>电流必须大于零。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3155"/>
        <location filename="../mainwindow.cpp" line="3552"/>
        <source>The last current must not be below the first one.</source>
        <translation>终止电流不能小于起始电流。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3204"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set the current.</source>
        <translation>尚未获知执行器的减速比（gear），测试需要它来设定电流。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3211"/>
        <source>The test measures the torque with the DYN-200 torque sensor, which is not connected.

%1</source>
        <translation>测试使用 DYN-200 扭矩传感器测量扭矩，但该传感器未连接。

%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3219"/>
        <source>The motor is driven with current in both directions, and the brake is not used: make sure the shaft is held.

kt is set to 1.0 for the test and restored afterwards.

Start the test?</source>
        <translation>电机将以双向电流驱动，且不使用制动器：请确保轴已固定。

测试期间 kt 设为 1.0，测试结束后恢复原值。

开始测试？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3308"/>
        <source>Step %1/%2: %3 A</source>
        <translation>步骤 %1/%2：%3 A</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3344"/>
        <location filename="../mainwindow.cpp" line="3907"/>
        <source>The original value of kt may not have been written back: %1

Check it in the Live Test panel.</source>
        <translation>kt 的原始值可能未写回：%1

请在 Live Test 面板中检查。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3358"/>
        <source>Get k_t stopped</source>
        <translation>获取 k_t 已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3409"/>
        <source>k_t: %1 (+), %2 (-), mean %3 N·m/A</source>
        <translation>k_t：%1 (+)，%2 (-)，平均 %3 N·m/A</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3413"/>
        <source>The torque constant could not be measured in both directions.</source>
        <translation>无法在两个方向上测得扭矩常数。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3417"/>
        <source>k_t is negative: check the sign of the torque scale in Preferences.</source>
        <translation>k_t 为负值：请在 Preferences 中检查扭矩系数的符号。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3559"/>
        <source>Select at least one stage.</source>
        <translation>请至少选择一个阶段。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3613"/>
        <source>These testbench devices are not connected: %1.

%2</source>
        <translation>以下试验台设备未连接：%1。

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3646"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set and measure the current.</source>
        <translation>执行器的减速比（gear）尚未知，测试需要它来设定和测量电流。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3652"/>
        <source>The torque constant of the actuator (kt) is not known yet, and the test needs it to measure the current.</source>
        <translation>执行器的转矩常数（kt）尚未知，测试需要它来测量电流。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3658"/>
        <source>The stall current limit is zero: check max_i of the actuator and the stall settings in Preferences.</source>
        <translation>堵转电流上限为零：请检查执行器的 max_i 以及 Preferences 中的堵转设置。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3675"/>
        <source>The selected stages need testbench devices that are not connected: %1.

%2</source>
        <translation>所选阶段需要的试验台设备未连接：%1。

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3733"/>
        <source>Disconnect the actuator shaft from the brake so that it turns without load. Make sure the shaft is free and nothing gets in the way of its rotation. Press Continue to measure the no-load characteristics.</source>
        <translation>断开执行器轴与制动器的机械连接，使轴无负载旋转。确认轴可自由转动且无任何阻碍。按 Continue 测量空载特性。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3738"/>
        <source>Connect the brake to the actuator shaft through the coupling and the torque sensor. Press Continue to measure the load characteristic.</source>
        <translation>通过联轴器和转矩传感器将制动器连接到执行器轴上。按 Continue 测量负载特性。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3743"/>
        <source>Remove the brake and fit a mechanical stop in its place that locks the shaft rigidly. Press Continue to measure the stall characteristics.</source>
        <translation>拆下制动器，在其位置安装刚性锁定轴的机械止动器。按 Continue 测量堵转特性。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3746"/>
        <source>The actuator will stand under current without turning and heats up quickly. The current rises in %1 steps of %2 s up to %3 A; kt is set to 1.0 for the stage and restored afterwards.</source>
        <translation>执行器将在通电状态下静止不转，会迅速发热。电流分 %1 级、每级 %2 s 升至 %3 A；本阶段 kt 设为 1.0，结束后恢复。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3764"/>
        <source>Skip stage</source>
        <translation>跳过阶段</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3765"/>
        <source>Abort test</source>
        <translation>中止测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3784"/>
        <location filename="../mainwindow.cpp" line="3785"/>
        <source>The actuator is no longer connected.</source>
        <translation>执行器已断开连接。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3890"/>
        <source>The stage did not start: %1</source>
        <translation>阶段未能启动：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3956"/>
        <source>No stage was run.</source>
        <translation>未执行任何阶段。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3961"/>
        <source>Performance stopped</source>
        <translation>Performance 测试已停止</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4028"/>
        <source>No-load: %1 %2, %3 A</source>
        <translation>空载：%1 %2，%3 A</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4033"/>
        <source>Max efficiency: %1 % at %2 N·m</source>
        <translation>最高效率：%1 %，转矩 %2 N·m</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4036"/>
        <source>Max power: %1 W at %2 N·m</source>
        <translation>最大功率：%1 W，转矩 %2 N·m</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4041"/>
        <source>Stall: %1 N·m, %2 A</source>
        <translation>堵转：%1 N·m，%2 A</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4045"/>
        <source>The torque is negative: check the sign of the torque scale in Preferences.</source>
        <translation>转矩为负：请检查 Preferences 中转矩系数的符号。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4085"/>
        <source>no-load</source>
        <translation>空载</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4088"/>
        <source>loaded</source>
        <translation>负载</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4091"/>
        <source>stall</source>
        <translation>堵转</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4094"/>
        <source>Stage %1/%2: %3</source>
        <translation>阶段 %1/%2：%3</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4160"/>
        <source>Test results</source>
        <translation>测试结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4264"/>
        <source>The test being compared</source>
        <translation>正在比较的主测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4382"/>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4383"/>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4400"/>
        <location filename="../mainwindow.cpp" line="4418"/>
        <source>Rename test</source>
        <translation>重命名测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4401"/>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4432"/>
        <source>Renamed to %1.</source>
        <translation>已重命名为 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4444"/>
        <location filename="../mainwindow.cpp" line="4474"/>
        <source>Delete test</source>
        <translation>删除测试</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4445"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>删除测试“%1”（%2 %3）及其全部文件？

文件夹将被永久删除，不会移至回收站。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4472"/>
        <source>Deleted %1.</source>
        <translation>已删除 %1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4553"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>原测试的以下数值超出当前字段允许的范围，已被调整：
%1

请在运行测试前检查。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4784"/>
        <source>Write the mean torque constant of this test into the kt register of the actuator?

Current value: %1
New value: %2</source>
        <translation>将此测试的平均转矩常数写入执行器的 kt 寄存器？

当前值：%1
新值：%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4798"/>
        <source>Writing k_t = %1 into the actuator.</source>
        <translation>正在将 k_t = %1 写入执行器。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4812"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 已存在。是否覆盖？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4813"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>以下文件已存在：
%1

是否覆盖？</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4913"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>这是正在比较的主测试。请选择其他测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4917"/>
        <location filename="../mainwindow.cpp" line="6205"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>只能比较同一类型的测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5191"/>
        <source>The connection to the actuator is not active.

Connect now? The test starts as soon as the actuator is ready.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5193"/>
        <source>The connection to the actuator is not active.

Connect now? %1 opens as soon as the actuator is ready.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5261"/>
        <source>The actuator has not reported its state in time. Try again once its readings appear in the header.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5278"/>
        <source>Connected. The actuator&apos;s limits and registers changed some of the conditions: check them and press Run Test.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6008"/>
        <source>Node ID: %1, Model: %2</source>
        <translation>节点 ID：%1，型号：%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6013"/>
        <source>Node ID: %1, restarting</source>
        <translation>节点 ID：%1，正在重启</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6016"/>
        <source>No actuator answered on %1.</source>
        <translation>%1 上没有执行器应答。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6032"/>
        <source>Node ID: %1</source>
        <translation>节点 ID：%1</translation>
    </message>
    <message>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation type="vanished">只能比较波形相同（%1）的测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2769"/>
        <source>Runs: %1 (%2 Kp × %3 Kd)
Frequencies per run: %4
Duration: up to %5</source>
        <translation>运行次数：%1（%2 个 Kp × %3 个 Kd）
每次运行的频率数：%4
时长：最多 %5</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3022"/>
        <source>Pairs with the bandwidth outside the swept range: %1. The end of the range was recorded for them.</source>
        <translation>带宽超出扫频范围的组数：%1。已为其记录范围边界。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5134"/>
        <location filename="../mainwindow.cpp" line="6065"/>
        <source>Disconnect</source>
        <translation>断开</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5108"/>
        <location filename="../mainwindow.cpp" line="5134"/>
        <location filename="../mainwindow.cpp" line="5910"/>
        <location filename="../mainwindow.cpp" line="6066"/>
        <location filename="../mainwindow.cpp" line="6194"/>
        <location filename="../mainwindow.cpp" line="6219"/>
        <source>Connecting...</source>
        <translation>正在连接...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="499"/>
        <location filename="../mainwindow.cpp" line="524"/>
        <source>Duration: %1</source>
        <translation>时长：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="508"/>
        <source>%1 frequencies · Duration: %2</source>
        <translation>%1 个频率 · 时长：%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="525"/>
        <source>One of %1 runs · %2 each</source>
        <translation>%1 次运行之一 · 每次 %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4990"/>
        <source>Resume</source>
        <translation>继续</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4990"/>
        <source>Pause</source>
        <translation>暂停</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5105"/>
        <location filename="../mainwindow.cpp" line="5134"/>
        <location filename="../mainwindow.cpp" line="5906"/>
        <location filename="../mainwindow.cpp" line="6064"/>
        <source>Disconnecting...</source>
        <translation>正在断开...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5111"/>
        <source>Connected to actuator node %1</source>
        <translation>已连接到执行器节点 %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5116"/>
        <location filename="../mainwindow.cpp" line="5919"/>
        <source>The actuator is restarting</source>
        <translation>执行器正在重启</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5117"/>
        <source>Connected, no actuator found</source>
        <translation>已连接，未找到执行器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5120"/>
        <location filename="../mainwindow.cpp" line="5974"/>
        <source>Not connected</source>
        <translation>未连接</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5160"/>
        <location filename="../mainwindow.cpp" line="5168"/>
        <location filename="../mainwindow.cpp" line="5450"/>
        <location filename="../mainwindow.cpp" line="5481"/>
        <source>Connection failed</source>
        <translation>连接失败</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5161"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>未选择驱动器的 CAN 接口。请在“首选项”窗口中选择。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5169"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

请检查该接口，或在“首选项”窗口中选择其他接口。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5176"/>
        <location filename="../mainwindow.cpp" line="5911"/>
        <source>Listening for actuators on %1...</source>
        <translation>正在 %1 上搜索驱动器...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5308"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>断开前正在停止测试……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5311"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>断开前正在停止 Live Test……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5323"/>
        <source>Disconnected.</source>
        <translation>已断开。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5371"/>
        <source>The connection to the testbench board was lost: %1</source>
        <translation>与试验台板的连接已中断：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5373"/>
        <source>The torque sensor stopped sending readings: %1</source>
        <translation>扭矩传感器已停止发送读数：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5379"/>
        <source>Torque sensor lost</source>
        <translation>扭矩传感器丢失</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5380"/>
        <source>%1

The plot has been switched to Torque.</source>
        <translation>%1

图表已切换为 Torque。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5424"/>
        <location filename="../mainwindow.cpp" line="5461"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>%2 秒内 %1 上没有 VBDrive 驱动器响应。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5431"/>
        <location filename="../mainwindow.cpp" line="5435"/>
        <source>These devices are not connected: %1.</source>
        <translation>以下设备未连接：%1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5469"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>总线上的其他 Cyphal 节点：%1。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5503"/>
        <source>Connected to the testbench board; no actuator found on %1.</source>
        <translation>已连接到试验台板；在 %1 上未找到执行器。</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="5505"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>已连接到 %1：找到 %n 个驱动器。</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5515"/>
        <source>node %1 (%2)</source>
        <translation>节点 %1（%2）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5518"/>
        <source>Actuator fault</source>
        <translation>驱动器故障</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5519"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>以下驱动器报告故障（is_fault = 1）：%1。

在故障清除之前无法对其运行测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5534"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>驱动器 %1（节点 %2）出现在总线上并报告故障。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5537"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>驱动器 %1（节点 %2）出现在总线上。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5612"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>无法读取“%1”：%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5663"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>驱动器节点 %1 停止发送心跳。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5687"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>写入寄存器后执行器 %1（节点 %2）停止响应；正在等待其重启……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5708"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>驱动器 %1（节点 %2）停止发送心跳。连接已关闭。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5717"/>
        <source>Connection lost</source>
        <translation>连接丢失</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5735"/>
        <source>Actuator node %1 is back.</source>
        <translation>执行器节点 %1 已恢复连接。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5864"/>
        <source>V</source>
        <translation>V</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5414"/>
        <source>actuator</source>
        <translation>驱动器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3610"/>
        <location filename="../mainwindow.cpp" line="3669"/>
        <location filename="../mainwindow.cpp" line="3670"/>
        <location filename="../mainwindow.cpp" line="5416"/>
        <source>torque sensor</source>
        <translation>扭矩传感器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3608"/>
        <location filename="../mainwindow.cpp" line="3666"/>
        <location filename="../mainwindow.cpp" line="3667"/>
        <location filename="../mainwindow.cpp" line="5418"/>
        <source>brake</source>
        <translation>制动器</translation>
    </message>
    <message>
        <source>Actuator and all the testbench devices are connected</source>
        <translation type="vanished">驱动器和所有测试台设备均已连接</translation>
    </message>
    <message>
        <source>You can start any test you want</source>
        <translation type="vanished">可以开始任何测试</translation>
    </message>
    <message>
        <source>You also can view previous results</source>
        <translation type="vanished">也可以查看以往的结果</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5439"/>
        <location filename="../mainwindow.cpp" line="5926"/>
        <source>Testbench is not fully ready</source>
        <translation>测试台尚未完全就绪</translation>
    </message>
    <message>
        <source>These devices are not connected: %1</source>
        <translation type="vanished">以下设备未连接：%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5441"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>请检查物理连接，或在“首选项”窗口中配置设备</translation>
    </message>
    <message>
        <source>This test is not available yet.</source>
        <translation type="vanished">此测试暂不可用。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6154"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>请先连接执行器再重新运行测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6180"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>暂不支持查看此类测试的结果。</translation>
    </message>
    <message>
        <source>Connect to the actuator to start a new test.</source>
        <translation type="vanished">请先连接执行器再开始新测试。</translation>
    </message>
    <message>
        <source>Connect to the actuator to run the test.</source>
        <translation type="vanished">请连接执行器以运行测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5250"/>
        <location filename="../mainwindow.cpp" line="6196"/>
        <location filename="../mainwindow.cpp" line="6226"/>
        <source>No actuator found.</source>
        <translation>未找到执行器。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6172"/>
        <location filename="../mainwindow.cpp" line="6228"/>
        <source>The actuator is busy.</source>
        <translation>执行器忙。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5907"/>
        <source>The link closes once the actuator has been switched off.</source>
        <translation>执行器关闭后连接将断开。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5916"/>
        <source>Connect to start a new test. Previous results can be viewed without a connection.</source>
        <translation>连接后即可开始新的测试。无需连接也可查看以往的结果。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5920"/>
        <source>It is picked up again as soon as it is back on the bus.</source>
        <translation>它重新出现在总线上后将被自动识别。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5922"/>
        <source>No actuator found</source>
        <translation>未找到执行器</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5923"/>
        <source>An actuator is picked up as soon as it appears on %1.</source>
        <translation>执行器出现在 %1 上后将被自动识别。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5927"/>
        <source>Tests that need the missing devices are not available. Check the physical connection or configure the devices below.</source>
        <translation>需要缺失设备的测试不可用。请检查物理连接或在下方配置设备。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5932"/>
        <source>Testbench is ready</source>
        <translation>测试台已就绪</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5933"/>
        <source>Choose a test in the New Test list on the left.</source>
        <translation>请在左侧的“新测试”列表中选择测试。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5958"/>
        <source>%1: %2, %3 %4</source>
        <translation>%1：%2，%3 %4</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5982"/>
        <source>%1 (actuator)</source>
        <translation>%1（执行器）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5983"/>
        <source>%1 (actuator), %2 (testbench)</source>
        <translation>%1（执行器），%2（测试台）</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6019"/>
        <location filename="../mainwindow.cpp" line="6029"/>
        <source>Searching...</source>
        <translation>正在搜索...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6165"/>
        <source>Connect an actuator to write k_t into it.</source>
        <translation>请连接执行器以写入 k_t。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6167"/>
        <source>This test has no mean torque constant.</source>
        <translation>此测试没有平均转矩常数。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6169"/>
        <source>The mean torque constant of this test is not positive: check the sign of the torque scale in Preferences.</source>
        <translation>此测试的平均转矩常数不为正：请在 Preferences 中检查转矩比例的符号。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6198"/>
        <source>Waiting for the actuator.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6217"/>
        <source>The test starts once the actuator is ready.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6222"/>
        <source>Not connected: Run Test connects to the actuator first.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6230"/>
        <source>Another test is running.</source>
        <translation>另一个测试正在运行。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6232"/>
        <source>The previous test is still being saved.</source>
        <translation>上一个测试仍在保存中。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6223"/>
        <location filename="../mainwindow.cpp" line="6234"/>
        <source>Correct the conditions marked in red.</source>
        <translation>请更正红色标记的条件。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6260"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>轨迹响应测试正在运行。是否停止测试并关闭程序？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6269"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>频率响应测试正在运行。是否停止测试并关闭程序？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6278"/>
        <source>A Bandwidth test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>带宽测试正在运行。是否停止测试并关闭程序？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6287"/>
        <source>A Get k_t test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>获取 k_t 测试正在进行。停止测试并关闭程序吗？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6296"/>
        <source>A Performance test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Performance 测试正在运行。停止测试并关闭程序吗？已采集的数据将被丢弃。</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6310"/>
        <source>Stopping the test before closing...</source>
        <translation>关闭前正在停止测试……</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6311"/>
        <source>Stopping Live Test before closing...</source>
        <translation>关闭前正在停止 Live Test……</translation>
    </message>
</context>
<context>
    <name>PerformanceSession</name>
    <message>
        <location filename="../control/performance_session.cpp" line="46"/>
        <source>The testbench board stopped answering, so the brake can be neither set nor released.</source>
        <translation>试验台板卡停止响应，制动器既无法设定也无法释放。</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="49"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>扭矩传感器已停止发送数据，没有它无法进行测试。</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="78"/>
        <source>The shaft moved by %1 rad during the stall: it is not locked.</source>
        <translation>堵转期间轴偏移了 %1 rad：轴未锁定。</translation>
    </message>
    <message>
        <source>The shaft turned at %1 rad/s during the stall: it is not locked.</source>
        <translation type="vanished">堵转期间轴以 %1 rad/s 转动：轴未锁定。</translation>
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
        <location filename="../ui/preferences_dialog.ui" line="781"/>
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
        <location filename="../ui/preferences_dialog.ui" line="973"/>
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
        <location filename="../ui/preferences_dialog.cpp" line="306"/>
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
        <location filename="../ui/preferences_dialog.ui" line="610"/>
        <source>Brake current offset:</source>
        <translation>制动电流偏移：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="617"/>
        <location filename="../ui/preferences_dialog.ui" line="675"/>
        <location filename="../ui/preferences_dialog.ui" line="924"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="632"/>
        <location filename="../ui/preferences_dialog.ui" line="661"/>
        <source>The brake current is sent to the brake regulator as (current + offset) / divisor. Releasing the brake always sends 0.</source>
        <translation>制动电流以 (电流 + 偏移) / 除数 的形式发送给电流稳定器。释放制动器时始终发送 0。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="639"/>
        <source>Brake current divisor:</source>
        <translation>制动电流除数：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="668"/>
        <source>Maximum brake current:</source>
        <translation>最大制动电流：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="693"/>
        <source>The highest brake current that can be entered on the Live Test panel.</source>
        <translation>Live Test 面板上可输入的最高制动电流。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="716"/>
        <source>Storage</source>
        <translation>存储</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="733"/>
        <source>recent_tests folder:</source>
        <translation>recent_tests 文件夹：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="745"/>
        <source>Default location</source>
        <translation>默认位置</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="752"/>
        <source>Browse...</source>
        <translation>浏览...</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="761"/>
        <source>Ask for confirmation before deleting a test</source>
        <translation>删除测试前请求确认</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="768"/>
        <source>Test data logging rate:</source>
        <translation>测试数据记录频率：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="784"/>
        <source>How often test data is written to the result files. 1000 Hz keeps every sample.</source>
        <translation>测试数据写入结果文件的频率。1000 Hz 会保存每个采样点。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="807"/>
        <source>Safety</source>
        <translation>安全</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="824"/>
        <source>Maximum stator temperature:</source>
        <translation>定子最高温度：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="843"/>
        <location filename="../ui/preferences_dialog.ui" line="872"/>
        <source> °C</source>
        <translation> °C</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="846"/>
        <source>A running test is aborted when the motor temperature exceeds this value.</source>
        <translation>电机温度超过此值时，正在进行的测试将被中止。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="853"/>
        <source>Maximum MCU temperature:</source>
        <translation>MCU 最高温度：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="875"/>
        <source>A running test is aborted when the controller temperature exceeds this value.</source>
        <translation>控制器温度超过此值时，正在进行的测试将被中止。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="882"/>
        <source>Long test warning:</source>
        <translation>长时间测试提醒：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="895"/>
        <source> min</source>
        <translation> 分钟</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="898"/>
        <source>Bandwidth asks for confirmation when its estimated duration exceeds this.</source>
        <translation>Bandwidth 测试的预计时长超过此值时将请求确认。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="905"/>
        <source>Stall maximum current:</source>
        <translation>堵转最大电流：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="927"/>
        <source>The Stall stage of Performance raises the current up to this value, or to the actuator&apos;s max_i when that is lower.</source>
        <translation>Performance 的堵转阶段将电流升至此值；若执行器 max_i 更低，则升至 max_i。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="934"/>
        <source>Stall steps:</source>
        <translation>堵转级数：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="947"/>
        <source>The number of equal current steps of the Stall stage.</source>
        <translation>堵转阶段等幅电流级数。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="954"/>
        <source>Stall step duration:</source>
        <translation>堵转每级时长：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="976"/>
        <source>How long each current step of the Stall stage is held.</source>
        <translation>堵转阶段每级电流的保持时间。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="983"/>
        <source>Stall position tolerance:</source>
        <translation>堵转位置容差：</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1002"/>
        <source> rad</source>
        <translation> rad</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1005"/>
        <source>The Stall stage is stopped when the shaft moves further than this from where the stage began: it is not locked. Backlash and the twist of the coupling must stay inside it.</source>
        <translation>若轴相对阶段开始时的位置偏移超过此值，堵转阶段将停止：说明轴未锁定。齿隙和联轴器扭转必须在此范围内。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1012"/>
        <source>Switch the actuator on and off with is_on</source>
        <translation>通过 is_on 开关执行器</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1015"/>
        <source>When off, a test starts and ends with an all-zero MIT command instead of writing is_on, and the actuator must already be on.</source>
        <translation>关闭时，测试以全零 MIT 指令开始和结束，而不写入 is_on，执行器必须已处于开启状态。</translation>
    </message>
    <message>
        <source>Stall velocity tolerance:</source>
        <translation type="vanished">堵转速度容差：</translation>
    </message>
    <message>
        <source>The Stall stage is stopped when the shaft turns faster than this: it is not locked.</source>
        <translation type="vanished">轴转速超过此值时堵转阶段将停止：说明轴未锁定。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="254"/>
        <source>Not selected</source>
        <translation>未选择</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="262"/>
        <source>%1 (down)</source>
        <translation>%1（未启用）</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="271"/>
        <source>%1 (not found)</source>
        <translation>%1（未找到）</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="273"/>
        <source>This interface is not present in the system right now.</source>
        <translation>系统中当前没有此接口。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="284"/>
        <source>Select the recent_tests folder</source>
        <translation>选择 recent_tests 文件夹</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="292"/>
        <source>System</source>
        <translation>跟随系统</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="294"/>
        <source>Disconnect to change.</source>
        <translation>断开连接后才能更改。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="312"/>
        <source>No CAN interface has been used yet.</source>
        <translation>尚未使用过任何 CAN 接口。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="314"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>上次使用：%1，节点 ID %2。</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="317"/>
        <source>Last used: %1.</source>
        <translation>上次使用：%1。</translation>
    </message>
</context>
<context>
    <name>RegisterTestSession</name>
    <message>
        <location filename="../control/register_test_session.cpp" line="138"/>
        <source>Reading the actuator registers...</source>
        <translation>正在读取执行器寄存器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="182"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>无法读取“%1”：%2</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="211"/>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation>执行器重启后未保留写入的值：%1。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="236"/>
        <source>Writing %1...</source>
        <translation>正在写入 %1……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="252"/>
        <source>Enabling the actuator...</source>
        <translation>正在启用执行器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="274"/>
        <source>Waiting for the actuator...</source>
        <translation>正在等待执行器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="298"/>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation>写入寄存器后执行器停止响应，正在等待其重启……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="312"/>
        <source>The actuator is back; checking the registers...</source>
        <translation>执行器已恢复，正在检查寄存器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="321"/>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation>写入寄存器后 %1 秒内执行器未恢复。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="370"/>
        <source>Releasing the actuator...</source>
        <translation>正在释放执行器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="388"/>
        <source>Restoring the registers...</source>
        <translation>正在恢复寄存器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="412"/>
        <source>Restoring the registers again...</source>
        <translation>正在再次恢复寄存器……</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="426"/>
        <source>%1

Values before the test: %2.</source>
        <translation>%1

测试前的值：%2。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="473"/>
        <source>The connection to the actuator was closed.</source>
        <translation>与执行器的连接已关闭。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="476"/>
        <source>The original registers were sent but not confirmed.</source>
        <translation>原始寄存器值已发送，但未得到确认。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="502"/>
        <source>Could not write the registers: %1</source>
        <translation>无法写入寄存器：%1</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="516"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="545"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>无法禁用执行器 (is_on)：%1</translation>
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
        <location filename="../ui/result_plot_controller.cpp" line="674"/>
        <source>The plot is not initialised.</source>
        <translation type="unfinished">图表尚未初始化。</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation type="obsolete">无法写入 %1。</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="717"/>
        <source>There is nothing to save.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="724"/>
        <location filename="../ui/result_plot_controller.cpp" line="789"/>
        <location filename="../ui/result_plot_controller.cpp" line="1088"/>
        <location filename="../ui/result_plot_controller.cpp" line="1104"/>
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
        <location filename="../ui/results_card_controller.cpp" line="137"/>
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
        <location filename="../ui/results_card_controller.cpp" line="272"/>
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
        <location filename="../ui/results_card_controller.cpp" line="263"/>
        <source>This test has nothing to plot.</source>
        <translation>此测试没有可显示的图表。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="293"/>
        <source>This test has no %1 data.</source>
        <translation>此测试没有%1数据。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="294"/>
        <source>This test has no data for %1.</source>
        <translation>此测试没有%1的数据。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="393"/>
        <source>The recording of this test is not loaded.</source>
        <translation>此测试的记录尚未加载。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="402"/>
        <source>Could not create the folder %1.</source>
        <translation>无法创建文件夹 %1。</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="424"/>
        <source>%1 could not be read: %2</source>
        <translation>无法读取 %1：%2</translation>
    </message>
</context>
<context>
    <name>SafetyMonitor</name>
    <message>
        <location filename="../control/safety_monitor.cpp" line="23"/>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation>%1温度 %2 °C 超过了 Preferences 中设置的上限 %3 °C。</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="69"/>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before starting.</source>
        <translation>执行器报告故障（is_fault = 1）。请在启动前清除故障。</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="73"/>
        <location filename="../control/safety_monitor.cpp" line="94"/>
        <source>Stator</source>
        <translation>定子</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="75"/>
        <location filename="../control/safety_monitor.cpp" line="98"/>
        <source>Microcontroller</source>
        <translation>微控制器</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="88"/>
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
    <name>SignalPreview</name>
    <message>
        <location filename="../ui/signal_preview.cpp" line="42"/>
        <location filename="../ui/signal_preview.cpp" line="72"/>
        <source>t, s</source>
        <translation>t，s</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="99"/>
        <source>Position, %1</source>
        <translation>位置，%1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="101"/>
        <source>Velocity, %1</source>
        <translation>速度，%1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="103"/>
        <source>Torque, N%1m</source>
        <translation>转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="110"/>
        <source>f, Hz</source>
        <translation>f，Hz</translation>
    </message>
</context>
<context>
    <name>TrajRespSession</name>
    <message>
        <source>Reading the actuator registers...</source>
        <translation type="vanished">正在读取执行器寄存器……</translation>
    </message>
    <message>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation type="vanished">无法读取“%1”：%2</translation>
    </message>
    <message>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation type="vanished">执行器重启后未保留写入的值：%1。</translation>
    </message>
    <message>
        <source>Writing %1...</source>
        <translation type="vanished">正在写入 %1……</translation>
    </message>
    <message>
        <source>Enabling the actuator...</source>
        <translation type="vanished">正在启用执行器……</translation>
    </message>
    <message>
        <source>Waiting for the actuator...</source>
        <translation type="vanished">正在等待执行器……</translation>
    </message>
    <message>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation type="vanished">写入寄存器后执行器停止响应，正在等待其重启……</translation>
    </message>
    <message>
        <source>The actuator is back; checking the registers...</source>
        <translation type="vanished">执行器已恢复，正在检查寄存器……</translation>
    </message>
    <message>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation type="vanished">写入寄存器后 %1 秒内执行器未恢复。</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="85"/>
        <source>The torque sensor stopped sending during the test, so torque_dyno has gaps.</source>
        <translation>测试期间扭矩传感器停止发送读数，torque_dyno 存在缺失。</translation>
    </message>
    <message>
        <source>Releasing the actuator...</source>
        <translation type="vanished">正在释放执行器……</translation>
    </message>
    <message>
        <source>Restoring the registers...</source>
        <translation type="vanished">正在恢复寄存器……</translation>
    </message>
    <message>
        <source>Restoring the registers again...</source>
        <translation type="vanished">正在再次恢复寄存器……</translation>
    </message>
    <message>
        <source>%1

Values before the test: %2.</source>
        <translation type="vanished">%1

测试前的值：%2。</translation>
    </message>
    <message>
        <source>The connection to the actuator was closed.</source>
        <translation type="vanished">与执行器的连接已关闭。</translation>
    </message>
    <message>
        <source>The original registers were sent but not confirmed.</source>
        <translation type="vanished">原始寄存器值已发送，但未得到确认。</translation>
    </message>
    <message>
        <source>Could not write the registers: %1</source>
        <translation type="vanished">无法写入寄存器：%1</translation>
    </message>
    <message>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation type="vanished">无法启用执行器 (is_on)：%1

如果执行器尚未校准，请先在 VBDriveWizard 中进行校准。</translation>
    </message>
    <message>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation type="vanished">无法禁用执行器 (is_on)：%1</translation>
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
    <name>bandwidth_view</name>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="97"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="106"/>
        <source>Bandwidth Map</source>
        <translation>带宽图</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="118"/>
        <source>Bode Kp %1 Kd %2</source>
        <translation>伯德图 Kp %1 Kd %2</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="148"/>
        <source>Bandwidth, Hz</source>
        <translation>带宽, Hz</translation>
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
        <location filename="../ui/freq_resp_view.cpp" line="70"/>
        <source>Bode</source>
        <translation>伯德图</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="91"/>
        <source>Sin %1 Hz</source>
        <translation>正弦 %1 Hz</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="131"/>
        <source>f, Hz</source>
        <translation>f, Hz</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="132"/>
        <location filename="../ui/freq_resp_view.cpp" line="147"/>
        <source>Amplitude ratio</source>
        <translation>幅值比</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="133"/>
        <source>Phase, %1</source>
        <translation>相位, %1</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="168"/>
        <source>Phase</source>
        <translation>相位</translation>
    </message>
</context>
<context>
    <name>get_kt_view</name>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="34"/>
        <source>CW</source>
        <translation>顺时针</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="39"/>
        <source>CCW</source>
        <translation>逆时针</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="44"/>
        <source>Torque, N%1m</source>
        <translation>转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="101"/>
        <source>Get k_t</source>
        <translation>获取 k_t</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="126"/>
        <source>Torque vs Current</source>
        <translation>转矩-电流</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="128"/>
        <source>k_t vs Current</source>
        <translation>k_t-电流</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="130"/>
        <source>Torque Deviation</source>
        <translation>转矩偏差</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="149"/>
        <source>Step %1 (%2 A)</source>
        <translation>步骤 %1（%2 A）</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="184"/>
        <source>Current, A</source>
        <translation>电流，A</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="200"/>
        <source>k_t %1 I</source>
        <translation>k_t %1 I</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="263"/>
        <source>k_t, N%1m/A</source>
        <translation>k_t，N%1m/A</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="289"/>
        <source>Current set-point, A</source>
        <translation>电流设定值，A</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="296"/>
        <source>Command</source>
        <translation>指令</translation>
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
        <source>First brake current</source>
        <translation>起始制动电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="40"/>
        <source>Last brake current</source>
        <translation>终止制动电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="42"/>
        <source>Brake current step</source>
        <translation>制动电流步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="44"/>
        <source>Reference velocity</source>
        <translation>参考转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="46"/>
        <source>No-load stage</source>
        <translation>空载阶段</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="47"/>
        <source>Loaded stage</source>
        <translation>负载阶段</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="48"/>
        <source>Stall stage</source>
        <translation>堵转阶段</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="49"/>
        <source>Brake current offset</source>
        <translation>制动电流偏移</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="51"/>
        <source>Brake current divisor</source>
        <translation>制动电流除数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="53"/>
        <source>Stall max current</source>
        <translation>堵转最大电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="55"/>
        <source>Stall steps</source>
        <translation>堵转步数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="56"/>
        <source>Stall hold time</source>
        <translation>堵转保持时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="58"/>
        <source>Stall position tolerance</source>
        <translation>堵转位置容差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="61"/>
        <source>Stall velocity tolerance</source>
        <translation>堵转速度容差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="62"/>
        <source>Periods</source>
        <translation>周期数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="63"/>
        <source>Reference value</source>
        <translation>参考量</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="64"/>
        <source>Trajectory form</source>
        <translation>轨迹形状</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="65"/>
        <location filename="../ui/metric_names.cpp" line="66"/>
        <source>Kp</source>
        <translation>Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="67"/>
        <location filename="../ui/metric_names.cpp" line="74"/>
        <source>Kd</source>
        <translation>Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="68"/>
        <source>First Kp</source>
        <translation>起始 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="69"/>
        <source>Last Kp</source>
        <translation>结束 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="70"/>
        <source>Kp step</source>
        <translation>Kp 步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="71"/>
        <source>First Kd</source>
        <translation>起始 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="72"/>
        <source>Last Kd</source>
        <translation>结束 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="73"/>
        <source>Kd step</source>
        <translation>Kd 步长</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="75"/>
        <source>Current loop Kp</source>
        <translation>电流环 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="76"/>
        <source>Current loop Kd</source>
        <translation>电流环 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="77"/>
        <source>Current loop Ki</source>
        <translation>电流环 Ki</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="78"/>
        <source>Torque constant</source>
        <translation>转矩常数</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="79"/>
        <location filename="../ui/metric_names.cpp" line="85"/>
        <source>Torque constant (CW)</source>
        <translation>转矩常数（顺时针）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="81"/>
        <location filename="../ui/metric_names.cpp" line="87"/>
        <source>Torque constant (CCW)</source>
        <translation>转矩常数（逆时针）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="83"/>
        <location filename="../ui/metric_names.cpp" line="89"/>
        <source>Torque constant (mean)</source>
        <translation>转矩常数（平均）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="91"/>
        <source>Bandwidth</source>
        <translation>带宽</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="92"/>
        <source>Resonant peak</source>
        <translation>谐振峰值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="93"/>
        <source>Resonant frequency</source>
        <translation>谐振频率</translation>
    </message>
    <message>
        <source>Phase margin</source>
        <translation type="vanished">相位裕度</translation>
    </message>
    <message>
        <source>Frequency at -90°</source>
        <translation type="vanished">-90° 处频率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="95"/>
        <source>Best Kp</source>
        <translation>最佳 Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="96"/>
        <source>Best Kd</source>
        <translation>最佳 Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="97"/>
        <source>Best bandwidth</source>
        <translation>最大带宽</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="98"/>
        <source>Overshoot</source>
        <translation>超调量</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="99"/>
        <source>Rise time</source>
        <translation>上升时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="100"/>
        <source>Settling time</source>
        <translation>调节时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="101"/>
        <source>Steady-state value</source>
        <translation>稳态值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="103"/>
        <source>Steady-state error</source>
        <translation>稳态误差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="105"/>
        <source>Peak</source>
        <translation>峰值</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="106"/>
        <source>Peak time</source>
        <translation>峰值时间</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="107"/>
        <source>Amplitude ratio</source>
        <translation>幅值比</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="108"/>
        <source>Phase lag</source>
        <translation>相位滞后</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="109"/>
        <source>Time lag</source>
        <translation>时间滞后</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="111"/>
        <source>Velocity error</source>
        <translation>速度误差</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="113"/>
        <location filename="../ui/metric_names.cpp" line="115"/>
        <source>No-load speed</source>
        <translation>空载转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="117"/>
        <source>No-load current</source>
        <translation>空载电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="118"/>
        <source>Rated speed</source>
        <translation>额定转速</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="119"/>
        <source>Rated torque</source>
        <translation>额定转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="120"/>
        <source>Rated current</source>
        <translation>额定电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="121"/>
        <source>Rated power</source>
        <translation>额定功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="122"/>
        <source>Max efficiency</source>
        <translation>最大效率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="123"/>
        <source>Torque at max efficiency</source>
        <translation>最大效率时转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="125"/>
        <source>Torque at max power</source>
        <translation>最大功率时转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="127"/>
        <source>Max tested torque</source>
        <translation>最大测试转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="129"/>
        <source>Max tested current</source>
        <translation>最大测试电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="131"/>
        <location filename="../ui/metric_names.cpp" line="133"/>
        <source>Max mechanical power</source>
        <translation>最大机械功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="134"/>
        <source>Stall torque</source>
        <translation>堵转转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="135"/>
        <source>Stall current</source>
        <translation>堵转电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="136"/>
        <source>Efficiency</source>
        <translation>效率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="137"/>
        <source>Heat losses</source>
        <translation>热损耗</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="138"/>
        <source>Mechanical power</source>
        <translation>机械功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="139"/>
        <source>Electric power</source>
        <translation>电功率</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="140"/>
        <location filename="../ui/metric_names.cpp" line="307"/>
        <source>Torque</source>
        <translation>转矩</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="141"/>
        <location filename="../ui/metric_names.cpp" line="305"/>
        <source>Velocity</source>
        <translation>速度</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="142"/>
        <source>Current</source>
        <translation>电流</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="143"/>
        <source>Torque (DYN-200)</source>
        <translation>转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="144"/>
        <source>Interrupted</source>
        <translation>已中断</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="301"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="303"/>
        <source>Position + Velocity</source>
        <translation>位置 + 速度</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="325"/>
        <source>Square</source>
        <translation>方波</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="327"/>
        <source>Sine</source>
        <translation>正弦</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="329"/>
        <source>Triangle</source>
        <translation>三角波</translation>
    </message>
</context>
<context>
    <name>performance_view</name>
    <message>
        <location filename="../ui/performance_view.cpp" line="64"/>
        <source>Performance</source>
        <translation>性能</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="91"/>
        <source>Performance Curves</source>
        <translation>性能曲线</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="112"/>
        <source>No-load</source>
        <translation>空载</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="119"/>
        <source>Brake %1 A</source>
        <translation>制动 %1 A</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="126"/>
        <source>Stall</source>
        <translation>堵转</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="155"/>
        <source>Torque, N%1m</source>
        <translation>转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="170"/>
        <source>Velocity</source>
        <translation>速度</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="171"/>
        <source>Velocity, %1</source>
        <translation>速度，%1</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="176"/>
        <source>Current</source>
        <translation>电流</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="177"/>
        <source>Current, A</source>
        <translation>电流，A</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="180"/>
        <source>Mechanical power</source>
        <translation>机械功率</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="181"/>
        <source>Mechanical power, W</source>
        <translation>机械功率，W</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="184"/>
        <source>Efficiency</source>
        <translation>效率</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="185"/>
        <source>Efficiency, %</source>
        <translation>效率，%</translation>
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
        <location filename="../ui/plot_export.cpp" line="98"/>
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
        <location filename="../ui/traj_resp_view.cpp" line="61"/>
        <location filename="../ui/traj_resp_view.cpp" line="327"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="63"/>
        <location filename="../ui/traj_resp_view.cpp" line="337"/>
        <source>Velocity</source>
        <translation>速度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="65"/>
        <location filename="../ui/traj_resp_view.cpp" line="347"/>
        <source>Torque</source>
        <translation>转矩</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="67"/>
        <location filename="../ui/traj_resp_view.cpp" line="356"/>
        <source>Current</source>
        <translation>电流</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="69"/>
        <source>Temperature</source>
        <translation>温度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="71"/>
        <source>Bus Voltage</source>
        <translation>母线电压</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="101"/>
        <source>Transient Response</source>
        <translation>瞬态响应</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="153"/>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation>%1 的格式不为此版本程序所识别（schema_version %2，应为 %3）。已显示可读取的数值，部分数值可能缺失。</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="161"/>
        <source>missing</source>
        <translation>缺失</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="258"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="260"/>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="311"/>
        <source>t, s</source>
        <translation>t，s</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="329"/>
        <source>Position, %1</source>
        <translation>位置，%1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="339"/>
        <source>Velocity, %1</source>
        <translation>速度，%1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="349"/>
        <source>Torque, N%1m</source>
        <translation>转矩，N%1m</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="358"/>
        <source>Current, A</source>
        <translation>电流，A</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="362"/>
        <source>Motor temperature</source>
        <translation>电机温度</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="364"/>
        <source>Temperature, %1C</source>
        <translation>温度，%1C</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="369"/>
        <source>Bus voltage</source>
        <translation>母线电压</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="371"/>
        <source>Bus voltage, V</source>
        <translation>母线电压，V</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="400"/>
        <source>Reference</source>
        <translation>参考值</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="411"/>
        <source>Torque (DYN-200)</source>
        <translation>转矩（DYN-200）</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="429"/>
        <source>Trajectory Response</source>
        <translation>轨迹响应</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="466"/>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation>只能比较波形相同（%1）的测试。</translation>
    </message>
</context>
</TS>
