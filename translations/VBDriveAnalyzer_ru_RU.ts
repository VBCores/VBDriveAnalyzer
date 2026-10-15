<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ru_RU">
<context>
    <name>BenchLink</name>
    <message>
        <location filename="../transport/bench_link.cpp" line="99"/>
        <source>No CAN interface is selected for the testbench board.</source>
        <translation>Для платы стенда не выбран CAN-интерфейс.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="129"/>
        <source>The Cyphal stack of the testbench bus reported an internal error.</source>
        <translation>Стек Cyphal шины стенда сообщил о внутренней ошибке.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="143"/>
        <source>Could not open CAN interface %1.</source>
        <translation>Не удалось открыть CAN-интерфейс %1.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="272"/>
        <source>The testbench board (node %1) reports health %2.</source>
        <translation>Плата стенда (узел %1) сообщает состояние %2.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="285"/>
        <source>The testbench board is not connected.</source>
        <translation>Плата стенда не подключена.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="288"/>
        <source>No heartbeat from the testbench board (node %1) on %2.</source>
        <translation>Нет heartbeat от платы стенда (узел %1) на %2.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="293"/>
        <source>The testbench board sends no torque readings (subject %1).</source>
        <translation>Плата стенда не присылает показания момента (subject %1).</translation>
    </message>
</context>
<context>
    <name>CanInterfaceList</name>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="29"/>
        <source>No CAN interface selected.</source>
        <translation>CAN-интерфейс не выбран.</translation>
    </message>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="31"/>
        <source>Interface %1 is down. Bring it up, for example:
  sudo ip link set %1 up type can bitrate 500000 dbitrate 2000000 fd on</source>
        <translation>Интерфейс %1 выключен. Включите его, например:
  sudo ip link set %1 up type can bitrate 500000 dbitrate 2000000 fd on</translation>
    </message>
    <message>
        <location filename="../transport/can_interface_list.cpp" line="38"/>
        <source>Interface %1 is not running in CAN FD mode (MTU %2, expected %3).
VBDrive uses Cyphal over CAN FD, so an FD-capable adapter is required.</source>
        <translation>Интерфейс %1 работает не в режиме CAN FD (MTU %2, ожидается %3).
VBDrive использует Cyphal поверх CAN FD, поэтому нужен адаптер с поддержкой FD.</translation>
    </message>
</context>
<context>
    <name>CompareController</name>
    <message>
        <source>Compare · %1</source>
        <translation type="vanished">Сравнение · %1</translation>
    </message>
    <message>
        <source>Trajectory Response</source>
        <translation type="vanished">Отработка траектории</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation type="vanished">Сравнение</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="246"/>
        <source>Select a test in the list to compare</source>
        <translation>Выберите проверку в списке для сравнения</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="266"/>
        <source>(interrupted)</source>
        <translation>(прервана)</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="307"/>
        <source>Metric</source>
        <translation>Параметр</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="309"/>
        <source>Difference</source>
        <translation>Разница</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="513"/>
        <source>These tests have no plot in common.</source>
        <translation>У этих проверок нет общих графиков.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="577"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="585"/>
        <source>%1 — reference</source>
        <translation>%1 — задание</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="588"/>
        <source>%1 — DYN-200</source>
        <translation>%1 — DYN-200</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="599"/>
        <source>%1 has no %2 data.</source>
        <translation>В проверке %1 нет данных: %2.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="600"/>
        <source>%1 has no data for %2.</source>
        <translation>В проверке %1 нет данных для графика %2.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="611"/>
        <source>Loading...</source>
        <translation>Загрузка...</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="726"/>
        <source>The recordings of these tests are not loaded.</source>
        <translation>Записи этих проверок не загружены.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="735"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="766"/>
        <source>%1 could not be read.</source>
        <translation>Не удалось прочитать %1.</translation>
    </message>
</context>
<context>
    <name>ConfigManager</name>
    <message>
        <location filename="../ui/config_manager.cpp" line="401"/>
        <location filename="../ui/config_manager.cpp" line="548"/>
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="560"/>
        <source>Settings loaded.</source>
        <translation>Настройки загружены.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="562"/>
        <source>No settings file found; defaults are in use.</source>
        <translation>Файл настроек не найден, используются значения по умолчанию.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="565"/>
        <source>Settings file could not be read; defaults are in use.</source>
        <translation>Не удалось прочитать файл настроек, используются значения по умолчанию.</translation>
    </message>
</context>
<context>
    <name>CyphalBridge</name>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="152"/>
        <source>The Cyphal stack reported an internal error.</source>
        <translation>Стек Cyphal сообщил о внутренней ошибке.</translation>
    </message>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="170"/>
        <source>Could not open CAN interface %1.</source>
        <translation>Не удалось открыть CAN-интерфейс %1.</translation>
    </message>
</context>
<context>
    <name>DriveLink</name>
    <message>
        <location filename="../transport/drive_link.cpp" line="82"/>
        <source>The CAN connection was closed.</source>
        <translation>CAN-соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="229"/>
        <source>The node stopped answering.</source>
        <translation>Узел перестал отвечать.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="239"/>
        <source>The actuator did not answer register &apos;%1&apos; in time.</source>
        <translation>Привод не ответил вовремя на запрос регистра «%1».</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="325"/>
        <source>Could not send the request.</source>
        <translation>Не удалось отправить запрос.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="364"/>
        <source>The answer for register &apos;%1&apos; is of the wrong type and was ignored.</source>
        <translation>Ответ для регистра «%1» имеет неверный тип и был отброшен.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="374"/>
        <source>The actuator did not accept the value.</source>
        <translation>Привод не принял значение.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="375"/>
        <source>Register &apos;%1&apos; is read-only.</source>
        <translation>Регистр «%1» доступен только для чтения.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="382"/>
        <source>The actuator kept &apos;%1&apos; at %2.</source>
        <translation>Привод оставил &apos;%1&apos; равным %2.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="393"/>
        <source>Register &apos;%1&apos; is not available on this actuator.</source>
        <translation>Регистр «%1» недоступен на этом приводе.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="443"/>
        <source>These registers were not written: %1</source>
        <translation>Эти регистры не записаны: %1</translation>
    </message>
    <message>
        <source>These registers were rejected by the actuator: %1</source>
        <translation type="vanished">Привод отклонил запись регистров: %1</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="525"/>
        <source>These values were not sent because they do not fit the register: %1</source>
        <translation>Эти значения не отправлены, так как не подходят регистру: %1</translation>
    </message>
</context>
<context>
    <name>FreqRespSession</name>
    <message>
        <location filename="../control/freq_response_session.cpp" line="89"/>
        <location filename="../control/freq_response_session.cpp" line="209"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="199"/>
        <source>Cooling down: stator %1 → %2 °C</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="265"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="328"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="376"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="388"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
    </message>
</context>
<context>
    <name>GetKtSession</name>
    <message>
        <location filename="../control/get_kt_session.cpp" line="45"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>Датчик момента перестал передавать данные, а без него проверка невозможна.</translation>
    </message>
</context>
<context>
    <name>LivePlotController</name>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="158"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="185"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="187"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="189"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="191"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="193"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="195"/>
        <source>Bus current</source>
        <translation>Ток шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="197"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="199"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="210"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="221"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="223"/>
        <location filename="../ui/live_plot_controller.cpp" line="229"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="227"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="232"/>
        <source>Bus current, A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Current, A</source>
        <translation type="vanished">Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="234"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="236"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="713"/>
        <location filename="../ui/live_plot_controller.cpp" line="729"/>
        <source>The plot is not initialised.</source>
        <translation>График не инициализирован.</translation>
    </message>
    <message>
        <source>The plot could not be rendered.</source>
        <translation type="vanished">Не удалось отрисовать график.</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation type="vanished">Не удалось записать %1.</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="736"/>
        <location filename="../ui/live_plot_controller.cpp" line="779"/>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>LiveTestSession</name>
    <message>
        <location filename="../control/live_test_session.cpp" line="107"/>
        <source>The connection to the testbench board was lost while current was applied to the brake, so the brake state is unknown.</source>
        <translation>Связь с платой стенда потеряна, когда на тормоз был подан ток, поэтому состояние тормоза неизвестно.</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="212"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="229"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
    </message>
    <message>
        <source>The actuator reports a fault (is_fault = 1).</source>
        <translation type="vanished">Привод сообщает об аварии (is_fault = 1).</translation>
    </message>
    <message>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation type="vanished">Температура (%1) %2 °C превысила предел %3 °C, заданный в Preferences.</translation>
    </message>
    <message>
        <source>Stator</source>
        <translation type="vanished">статор</translation>
    </message>
    <message>
        <source>Microcontroller</source>
        <translation type="vanished">микроконтроллер</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../mainwindow.ui" line="14"/>
        <location filename="../mainwindow.ui" line="51"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5819"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5821"/>
        <source>VBDrive Analyzer</source>
        <translation>VBDrive Analyzer</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="61"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5822"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="78"/>
        <location filename="../mainwindow.ui" line="7969"/>
        <location filename="../mainwindow.cpp" line="5799"/>
        <location filename="../mainwindow.cpp" line="6774"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5823"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6277"/>
        <source>Connect</source>
        <translation>Подключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="99"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5824"/>
        <source>Node ID:</source>
        <translation>ID узла:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="292"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5831"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Select test</source>
        <translation type="vanished">Выберите проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3479"/>
        <location filename="../mainwindow.cpp" line="421"/>
        <location filename="../mainwindow.cpp" line="795"/>
        <location filename="../mainwindow.cpp" line="1263"/>
        <location filename="../mainwindow.cpp" line="1692"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6032"/>
        <source>Live Test</source>
        <translation>Ручной режим</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="352"/>
        <location filename="../mainwindow.ui" line="4607"/>
        <location filename="../mainwindow.cpp" line="423"/>
        <location filename="../mainwindow.cpp" line="3425"/>
        <location filename="../mainwindow.cpp" line="3432"/>
        <location filename="../mainwindow.cpp" line="3573"/>
        <location filename="../mainwindow.cpp" line="3590"/>
        <location filename="../mainwindow.cpp" line="3596"/>
        <location filename="../mainwindow.cpp" line="3644"/>
        <location filename="../mainwindow.cpp" line="7025"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5837"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6099"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="362"/>
        <location filename="../mainwindow.ui" line="5978"/>
        <location filename="../mainwindow.cpp" line="427"/>
        <location filename="../mainwindow.cpp" line="4261"/>
        <location filename="../mainwindow.cpp" line="4268"/>
        <location filename="../mainwindow.cpp" line="4363"/>
        <location filename="../mainwindow.cpp" line="4529"/>
        <location filename="../mainwindow.cpp" line="4546"/>
        <location filename="../mainwindow.cpp" line="4552"/>
        <location filename="../mainwindow.cpp" line="4649"/>
        <location filename="../mainwindow.cpp" line="7043"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5839"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6174"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="367"/>
        <location filename="../mainwindow.ui" line="6744"/>
        <location filename="../mainwindow.cpp" line="429"/>
        <location filename="../mainwindow.cpp" line="3017"/>
        <location filename="../mainwindow.cpp" line="3033"/>
        <location filename="../mainwindow.cpp" line="3149"/>
        <location filename="../mainwindow.cpp" line="3166"/>
        <location filename="../mainwindow.cpp" line="3236"/>
        <location filename="../mainwindow.cpp" line="7016"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5840"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6220"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="372"/>
        <location filename="../mainwindow.ui" line="961"/>
        <location filename="../mainwindow.ui" line="1682"/>
        <location filename="../mainwindow.cpp" line="431"/>
        <location filename="../mainwindow.cpp" line="2575"/>
        <location filename="../mainwindow.cpp" line="2591"/>
        <location filename="../mainwindow.cpp" line="2685"/>
        <location filename="../mainwindow.cpp" line="2701"/>
        <location filename="../mainwindow.cpp" line="2757"/>
        <location filename="../mainwindow.cpp" line="7007"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5841"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5890"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5931"/>
        <source>Frequency Response</source>
        <translation>АФЧХ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="377"/>
        <location filename="../mainwindow.ui" line="2548"/>
        <location filename="../mainwindow.cpp" line="433"/>
        <location filename="../mainwindow.cpp" line="2065"/>
        <location filename="../mainwindow.cpp" line="2079"/>
        <location filename="../mainwindow.cpp" line="2083"/>
        <location filename="../mainwindow.cpp" line="2290"/>
        <location filename="../mainwindow.cpp" line="2306"/>
        <location filename="../mainwindow.cpp" line="2313"/>
        <location filename="../mainwindow.cpp" line="2319"/>
        <location filename="../mainwindow.cpp" line="2370"/>
        <location filename="../mainwindow.cpp" line="6998"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5842"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5979"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="322"/>
        <location filename="../mainwindow.ui" line="1666"/>
        <location filename="../mainwindow.ui" line="2532"/>
        <location filename="../mainwindow.ui" line="3463"/>
        <location filename="../mainwindow.ui" line="4591"/>
        <location filename="../mainwindow.ui" line="5287"/>
        <location filename="../mainwindow.ui" line="5962"/>
        <location filename="../mainwindow.ui" line="6728"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5834"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5930"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5978"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6031"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6098"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6138"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6173"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6219"/>
        <source>NEW TEST</source>
        <translation>НОВАЯ ПРОВЕРКА</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="341"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5836"/>
        <source>RECENT RESULTS</source>
        <translation>ПОСЛЕДНИЕ РЕЗУЛЬТАТЫ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="386"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5846"/>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="391"/>
        <location filename="../mainwindow.ui" line="525"/>
        <location filename="../mainwindow.ui" line="1056"/>
        <location filename="../mainwindow.ui" line="1225"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5845"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5855"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5895"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5901"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="545"/>
        <location filename="../mainwindow.ui" line="1082"/>
        <location filename="../mainwindow.ui" line="1245"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5856"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5896"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5902"/>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="443"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5849"/>
        <source>Step Response</source>
        <translation>Переходная характеристика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="121"/>
        <location filename="../mainwindow.ui" line="485"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5825"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5853"/>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="505"/>
        <location filename="../mainwindow.ui" line="2045"/>
        <location filename="../mainwindow.ui" line="2768"/>
        <location filename="../mainwindow.ui" line="4708"/>
        <location filename="../mainwindow.ui" line="5404"/>
        <location filename="../mainwindow.ui" line="6135"/>
        <location filename="../mainwindow.ui" line="6881"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5854"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5949"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5990"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6104"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6144"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6184"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6227"/>
        <source>Test Name</source>
        <translation>Имя проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="565"/>
        <location filename="../mainwindow.ui" line="1112"/>
        <location filename="../mainwindow.ui" line="1275"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5857"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5897"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5903"/>
        <source>Comment:</source>
        <translation>Комментарий:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="572"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5858"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="605"/>
        <location filename="../mainwindow.ui" line="1333"/>
        <location filename="../mainwindow.ui" line="1728"/>
        <location filename="../mainwindow.ui" line="2594"/>
        <location filename="../mainwindow.ui" line="4653"/>
        <location filename="../mainwindow.ui" line="5349"/>
        <location filename="../mainwindow.ui" line="6024"/>
        <location filename="../mainwindow.ui" line="6790"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5860"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5905"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5935"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5983"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6103"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6143"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6178"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6224"/>
        <source>Conditions</source>
        <translation>Условия</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2812"/>
        <location filename="../mainwindow.ui" line="3912"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5994"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6053"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2867"/>
        <location filename="../mainwindow.ui" line="3589"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5997"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6039"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="649"/>
        <location filename="../mainwindow.ui" line="1367"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5861"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5906"/>
        <source>Numerical Results</source>
        <translation>Численные результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="718"/>
        <location filename="../mainwindow.ui" line="1410"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5866"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5907"/>
        <source>Plot Type:</source>
        <translation>Тип графика:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="741"/>
        <location filename="../mainwindow.ui" line="1446"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5867"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5908"/>
        <source>Data:</source>
        <translation>Данные:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1870"/>
        <location filename="../mainwindow.ui" line="2459"/>
        <location filename="../mainwindow.ui" line="2956"/>
        <location filename="../mainwindow.ui" line="3390"/>
        <location filename="../mainwindow.ui" line="3674"/>
        <location filename="../mainwindow.ui" line="4017"/>
        <location filename="../mainwindow.ui" line="4391"/>
        <location filename="../mainwindow.ui" line="5209"/>
        <location filename="../mainwindow.ui" line="6655"/>
        <location filename="../mainwindow.ui" line="7163"/>
        <location filename="../mainwindow.ui" line="7778"/>
        <location filename="../mainwindow.cpp" line="245"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5941"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5973"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6002"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6026"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6042"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6058"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6077"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6132"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6214"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6246"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6272"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1890"/>
        <location filename="../mainwindow.ui" line="2464"/>
        <location filename="../mainwindow.ui" line="2966"/>
        <location filename="../mainwindow.ui" line="3395"/>
        <location filename="../mainwindow.ui" line="3707"/>
        <location filename="../mainwindow.ui" line="4030"/>
        <location filename="../mainwindow.ui" line="4396"/>
        <location filename="../mainwindow.ui" line="5214"/>
        <location filename="../mainwindow.ui" line="6660"/>
        <location filename="../mainwindow.ui" line="7183"/>
        <location filename="../mainwindow.ui" line="7783"/>
        <location filename="../mainwindow.cpp" line="247"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5943"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5974"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6003"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6027"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6044"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6059"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6078"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6133"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6215"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6248"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6273"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1900"/>
        <location filename="../mainwindow.ui" line="2469"/>
        <location filename="../mainwindow.ui" line="2976"/>
        <location filename="../mainwindow.ui" line="3400"/>
        <location filename="../mainwindow.ui" line="3740"/>
        <location filename="../mainwindow.ui" line="4040"/>
        <location filename="../mainwindow.ui" line="4401"/>
        <location filename="../mainwindow.ui" line="5219"/>
        <location filename="../mainwindow.ui" line="6665"/>
        <location filename="../mainwindow.ui" line="7788"/>
        <location filename="../mainwindow.cpp" line="249"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5944"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5975"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6004"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6028"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6046"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6060"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6079"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6134"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6216"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6274"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">Температура</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="155"/>
        <location filename="../mainwindow.cpp" line="259"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5826"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="668"/>
        <location filename="../mainwindow.cpp" line="5195"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5862"/>
        <source>Run Again</source>
        <translation>Повторить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="675"/>
        <location filename="../mainwindow.cpp" line="5543"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5863"/>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="833"/>
        <location filename="../mainwindow.ui" line="1559"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5877"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5918"/>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="695"/>
        <location filename="../mainwindow.cpp" line="5447"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5864"/>
        <source>Write k_t</source>
        <translation>Записать k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1026"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5894"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1125"/>
        <location filename="../mainwindow.ui" line="1288"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5898"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5904"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1162"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5899"/>
        <source>VS</source>
        <translation>против</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1195"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5900"/>
        <source>Test 2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Metric</source>
        <translation type="vanished">Параметр</translation>
    </message>
    <message>
        <source>Difference</source>
        <translation type="vanished">Разница</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1777"/>
        <location filename="../mainwindow.ui" line="1809"/>
        <location filename="../mainwindow.ui" line="1952"/>
        <location filename="../mainwindow.ui" line="2686"/>
        <location filename="../mainwindow.ui" line="3919"/>
        <location filename="../mainwindow.ui" line="7014"/>
        <location filename="../mainwindow.ui" line="7053"/>
        <location filename="../mainwindow.ui" line="7106"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5936"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5937"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5947"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5986"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6054"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6235"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6238"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6243"/>
        <source> Hz</source>
        <translation> Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1847"/>
        <location filename="../mainwindow.ui" line="2775"/>
        <location filename="../mainwindow.ui" line="3879"/>
        <location filename="../mainwindow.ui" line="7093"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5938"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5991"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6051"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6242"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1854"/>
        <location filename="../mainwindow.ui" line="2761"/>
        <location filename="../mainwindow.ui" line="4728"/>
        <location filename="../mainwindow.ui" line="5424"/>
        <location filename="../mainwindow.ui" line="6109"/>
        <location filename="../mainwindow.ui" line="7001"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5939"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5989"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6106"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6146"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6182"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6234"/>
        <source>Comment</source>
        <translation>Комментарий</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1861"/>
        <location filename="../mainwindow.ui" line="2948"/>
        <location filename="../mainwindow.ui" line="7154"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5940"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6001"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6245"/>
        <source>Reference Value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1880"/>
        <location filename="../mainwindow.ui" line="7173"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5942"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6247"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1932"/>
        <location filename="../mainwindow.ui" line="2679"/>
        <location filename="../mainwindow.ui" line="3773"/>
        <location filename="../mainwindow.ui" line="3945"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5945"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5985"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6048"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6055"/>
        <source>Kp</source>
        <translation>Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1945"/>
        <location filename="../mainwindow.ui" line="2782"/>
        <location filename="../mainwindow.ui" line="3803"/>
        <location filename="../mainwindow.ui" line="3975"/>
        <location filename="../mainwindow.ui" line="6092"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5946"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5992"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6049"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6056"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6180"/>
        <source>Kd</source>
        <translation>Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2013"/>
        <location filename="../mainwindow.ui" line="2916"/>
        <location filename="../mainwindow.ui" line="3681"/>
        <location filename="../mainwindow.ui" line="3886"/>
        <location filename="../mainwindow.ui" line="6972"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5948"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6000"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6043"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6052"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6232"/>
        <source> rad</source>
        <translation> рад</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2087"/>
        <location filename="../mainwindow.ui" line="6920"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5950"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6229"/>
        <source>First Frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2100"/>
        <location filename="../mainwindow.ui" line="3566"/>
        <location filename="../mainwindow.ui" line="4811"/>
        <location filename="../mainwindow.ui" line="5507"/>
        <location filename="../mainwindow.ui" line="6159"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5951"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6037"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6111"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6151"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6187"/>
        <source>Step</source>
        <translation>Шаг</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2113"/>
        <location filename="../mainwindow.ui" line="6888"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5952"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6228"/>
        <source>Last Frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2266"/>
        <location filename="../mainwindow.ui" line="3214"/>
        <location filename="../mainwindow.ui" line="5016"/>
        <location filename="../mainwindow.ui" line="5712"/>
        <location filename="../mainwindow.ui" line="6462"/>
        <location filename="../mainwindow.ui" line="7520"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5957"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6012"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6116"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6156"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6198"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6252"/>
        <source>Running Test...</source>
        <translation>Идёт проверка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2306"/>
        <location filename="../mainwindow.ui" line="7558"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5958"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6253"/>
        <source>Current Frequency:</source>
        <translation>Текущая частота:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2313"/>
        <location filename="../mainwindow.ui" line="5063"/>
        <location filename="../mainwindow.ui" line="5759"/>
        <location filename="../mainwindow.ui" line="6509"/>
        <location filename="../mainwindow.ui" line="7565"/>
        <location filename="../mainwindow.ui" line="7596"/>
        <location filename="../mainwindow.ui" line="7620"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5959"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6118"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6158"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6200"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6254"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6257"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6259"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2323"/>
        <location filename="../mainwindow.ui" line="7575"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5960"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6255"/>
        <source>Hz</source>
        <translation>Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2337"/>
        <location filename="../mainwindow.ui" line="3305"/>
        <location filename="../mainwindow.ui" line="5087"/>
        <location filename="../mainwindow.ui" line="5783"/>
        <location filename="../mainwindow.ui" line="6533"/>
        <location filename="../mainwindow.ui" line="7670"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5962"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6019"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6121"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6161"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6203"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6263"/>
        <source>Position:</source>
        <translation>Положение:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2344"/>
        <location filename="../mainwindow.ui" line="3274"/>
        <location filename="../mainwindow.ui" line="5094"/>
        <location filename="../mainwindow.ui" line="5790"/>
        <location filename="../mainwindow.ui" line="6540"/>
        <location filename="../mainwindow.ui" line="7718"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5963"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6015"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6122"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6162"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6204"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6269"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2354"/>
        <location filename="../mainwindow.ui" line="3298"/>
        <location filename="../mainwindow.ui" line="5104"/>
        <location filename="../mainwindow.ui" line="5800"/>
        <location filename="../mainwindow.ui" line="6550"/>
        <location filename="../mainwindow.ui" line="7677"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5964"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6018"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6123"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6163"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6205"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6264"/>
        <source>rad</source>
        <translation>рад</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2361"/>
        <location filename="../mainwindow.ui" line="3312"/>
        <location filename="../mainwindow.ui" line="5111"/>
        <location filename="../mainwindow.ui" line="5807"/>
        <location filename="../mainwindow.ui" line="6557"/>
        <location filename="../mainwindow.ui" line="7663"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5965"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6020"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6124"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6164"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6206"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6262"/>
        <source>Velocity:</source>
        <translation>Скорость:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2368"/>
        <location filename="../mainwindow.ui" line="3254"/>
        <location filename="../mainwindow.ui" line="5118"/>
        <location filename="../mainwindow.ui" line="5814"/>
        <location filename="../mainwindow.ui" line="6564"/>
        <location filename="../mainwindow.ui" line="7684"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5966"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6013"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6125"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6165"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6207"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6265"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2378"/>
        <location filename="../mainwindow.ui" line="3284"/>
        <location filename="../mainwindow.ui" line="5128"/>
        <location filename="../mainwindow.ui" line="5824"/>
        <location filename="../mainwindow.ui" line="6574"/>
        <location filename="../mainwindow.ui" line="7656"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5967"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6016"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6126"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6166"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6208"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6261"/>
        <source>rad/s</source>
        <translation>рад/с</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2385"/>
        <location filename="../mainwindow.ui" line="3319"/>
        <location filename="../mainwindow.ui" line="5135"/>
        <location filename="../mainwindow.ui" line="5831"/>
        <location filename="../mainwindow.ui" line="6581"/>
        <location filename="../mainwindow.ui" line="7711"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5968"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6021"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6127"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6167"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6209"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6268"/>
        <source>Torque:</source>
        <translation>Момент:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2392"/>
        <location filename="../mainwindow.ui" line="3264"/>
        <location filename="../mainwindow.ui" line="5142"/>
        <location filename="../mainwindow.ui" line="5838"/>
        <location filename="../mainwindow.ui" line="6588"/>
        <location filename="../mainwindow.ui" line="7694"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5969"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6014"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6128"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6168"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6210"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6266"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2402"/>
        <location filename="../mainwindow.ui" line="3326"/>
        <location filename="../mainwindow.ui" line="5152"/>
        <location filename="../mainwindow.ui" line="5769"/>
        <location filename="../mainwindow.ui" line="5848"/>
        <location filename="../mainwindow.ui" line="6598"/>
        <location filename="../mainwindow.ui" line="7704"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5970"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6022"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6129"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6159"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6169"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6211"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6267"/>
        <source>N·m</source>
        <translation>Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2435"/>
        <location filename="../mainwindow.ui" line="3366"/>
        <location filename="../mainwindow.ui" line="4367"/>
        <location filename="../mainwindow.ui" line="5185"/>
        <location filename="../mainwindow.ui" line="5881"/>
        <location filename="../mainwindow.ui" line="6631"/>
        <location filename="../mainwindow.ui" line="7754"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5972"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6025"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6076"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6131"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6171"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6213"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6271"/>
        <source>Live Signal</source>
        <translation>Отображаемый сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5752"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6157"/>
        <source>Set Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7976"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6278"/>
        <source>Open last result</source>
        <translation>Открыть последний результат</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="8023"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6280"/>
        <source>TESTBENCH</source>
        <translation>СТЕНД</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="8048"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6281"/>
        <source>CAN interface</source>
        <translation>CAN-интерфейс</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="8062"/>
        <location filename="../mainwindow.ui" line="8090"/>
        <location filename="../mainwindow.ui" line="8118"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6282"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6284"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6286"/>
        <source>Configure…</source>
        <translation>Настроить…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="8076"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6283"/>
        <source>Actuator</source>
        <translation>Привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="8104"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6285"/>
        <source>Testbench</source>
        <translation>Стенд</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2175"/>
        <location filename="../mainwindow.ui" line="3123"/>
        <location filename="../mainwindow.ui" line="4905"/>
        <location filename="../mainwindow.ui" line="5601"/>
        <location filename="../mainwindow.ui" line="6358"/>
        <location filename="../mainwindow.ui" line="7412"/>
        <location filename="../mainwindow.cpp" line="2422"/>
        <location filename="../mainwindow.cpp" line="2817"/>
        <location filename="../mainwindow.cpp" line="3297"/>
        <location filename="../mainwindow.cpp" line="3696"/>
        <location filename="../mainwindow.cpp" line="4080"/>
        <location filename="../mainwindow.cpp" line="4745"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5955"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6010"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6113"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6153"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6195"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6249"/>
        <source>Run Test</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2643"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5984"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="257"/>
        <location filename="../mainwindow.ui" line="2747"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5829"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5987"/>
        <source>k_t</source>
        <translation>k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="223"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5828"/>
        <source>MCU Temp</source>
        <translation>Температура MCU</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="357"/>
        <location filename="../mainwindow.ui" line="5303"/>
        <location filename="../mainwindow.cpp" line="425"/>
        <location filename="../mainwindow.cpp" line="3827"/>
        <location filename="../mainwindow.cpp" line="3835"/>
        <location filename="../mainwindow.cpp" line="3967"/>
        <location filename="../mainwindow.cpp" line="3985"/>
        <location filename="../mainwindow.cpp" line="4032"/>
        <location filename="../mainwindow.cpp" line="7034"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5838"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6139"/>
        <source>Torque Deviation</source>
        <translation type="unfinished">Отклонение момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="433"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5848"/>
        <source>RESULT</source>
        <translation>РЕЗУЛЬТАТ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="858"/>
        <location filename="../mainwindow.ui" line="1584"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5881"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5922"/>
        <source>Fit to Data</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="883"/>
        <location filename="../mainwindow.ui" line="1609"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5885"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5926"/>
        <source>Crosshair</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="945"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5889"/>
        <source>COMPARE</source>
        <translation>СРАВНЕНИЕ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="786"/>
        <location filename="../mainwindow.ui" line="1505"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5872"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5913"/>
        <source>ΔX:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="800"/>
        <location filename="../mainwindow.ui" line="1519"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5874"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5915"/>
        <source>ΔY:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2126"/>
        <location filename="../mainwindow.ui" line="3049"/>
        <location filename="../mainwindow.ui" line="6871"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5953"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6007"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6226"/>
        <source>Signal</source>
        <translation>Сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2136"/>
        <location filename="../mainwindow.ui" line="3059"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5954"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6008"/>
        <source>Position controller</source>
        <translation>Регулятор положения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2222"/>
        <location filename="../mainwindow.ui" line="3170"/>
        <location filename="../mainwindow.ui" line="4957"/>
        <location filename="../mainwindow.ui" line="5653"/>
        <location filename="../mainwindow.ui" line="6410"/>
        <location filename="../mainwindow.ui" line="7464"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5956"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6011"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6114"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6154"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6196"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6250"/>
        <source>Preview</source>
        <translation>Предпросмотр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2754"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5988"/>
        <source>I_Kp</source>
        <translation>I_Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2805"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5993"/>
        <source>I_Kd</source>
        <translation>I_Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2819"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5995"/>
        <source>I_Ki</source>
        <translation>I_Ki</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2858"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5996"/>
        <source>Trajectory Form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2877"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5998"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2887"/>
        <location filename="../mainwindow.ui" line="3599"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5999"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6040"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3030"/>
        <location filename="../mainwindow.ui" line="4173"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6006"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6067"/>
        <source> N·m/A</source>
        <translation> Н·м/А</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3069"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6009"/>
        <source>Drive registers</source>
        <translation>Регистры привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3545"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6036"/>
        <source>Trajectory</source>
        <translation>Траектория</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3579"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6038"/>
        <source>Sin</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3647"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6041"/>
        <source>Step Targets</source>
        <translation>Желаемые значения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3714"/>
        <location filename="../mainwindow.ui" line="6073"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6045"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6179"/>
        <source> rad/s</source>
        <translation> рад/с</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3747"/>
        <location filename="../mainwindow.ui" line="5450"/>
        <location filename="../mainwindow.ui" line="5482"/>
        <location filename="../mainwindow.ui" line="5514"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6047"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6148"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6150"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6152"/>
        <source> N·m</source>
        <translation> Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3855"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6050"/>
        <source>Trajectory Targets</source>
        <translation>Желаемые значения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2988"/>
        <location filename="../mainwindow.ui" line="4005"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6005"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6057"/>
        <source>+derivative</source>
        <translation>+производная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4072"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6061"/>
        <source>Brake</source>
        <translation>Тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4145"/>
        <location filename="../mainwindow.cpp" line="1710"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6064"/>
        <source>Run</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4154"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6065"/>
        <source>Registers</source>
        <translation>Регистры</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4160"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6066"/>
        <source>Torque const</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4192"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6068"/>
        <source>Current Kp</source>
        <translation>Kp тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4221"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6069"/>
        <source>Current Ki</source>
        <translation>Ki тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4250"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6070"/>
        <source>Current Kd</source>
        <translation>Kd тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4279"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6071"/>
        <source>Write</source>
        <translation>Записать</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4286"/>
        <location filename="../mainwindow.ui" line="4293"/>
        <location filename="../mainwindow.ui" line="4300"/>
        <location filename="../mainwindow.ui" line="4307"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6072"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6073"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6074"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6075"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4406"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6080"/>
        <source>Ext Velocity</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4411"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6081"/>
        <source>Ext Torque</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4779"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6109"/>
        <source>First Current</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4747"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6107"/>
        <source>Last Current</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5056"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6117"/>
        <source>Set Current:</source>
        <translation>Заданный ток:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6099"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6181"/>
        <source>Stages</source>
        <translation>Этапы</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6142"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6185"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6238"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6194"/>
        <source>Loaded</source>
        <translation>Нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6204"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6190"/>
        <source>Stall</source>
        <translation>Стопор</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="189"/>
        <location filename="../mainwindow.ui" line="4416"/>
        <location filename="../mainwindow.ui" line="5224"/>
        <location filename="../mainwindow.cpp" line="257"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5827"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6082"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6135"/>
        <source>Motor Temp</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4438"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6085"/>
        <source>Play/Pause Plot Data</source>
        <translation>Пауза/продолжить отрисовку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4458"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6088"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="751"/>
        <location filename="../mainwindow.ui" line="1470"/>
        <location filename="../mainwindow.ui" line="4485"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5868"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5909"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6089"/>
        <source>X:</source>
        <translation>X:</translation>
    </message>
    <message>
        <source>Select test…</source>
        <translation type="vanished">Выберите проверку…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="474"/>
        <location filename="../mainwindow.ui" line="992"/>
        <location filename="../mainwindow.ui" line="1713"/>
        <location filename="../mainwindow.ui" line="2579"/>
        <location filename="../mainwindow.ui" line="3510"/>
        <location filename="../mainwindow.ui" line="4638"/>
        <location filename="../mainwindow.ui" line="5334"/>
        <location filename="../mainwindow.ui" line="6009"/>
        <location filename="../mainwindow.ui" line="6775"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5851"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5892"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5933"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5981"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6034"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6101"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6141"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6176"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6222"/>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="758"/>
        <location filename="../mainwindow.ui" line="772"/>
        <location filename="../mainwindow.ui" line="793"/>
        <location filename="../mainwindow.ui" line="807"/>
        <location filename="../mainwindow.ui" line="1477"/>
        <location filename="../mainwindow.ui" line="1491"/>
        <location filename="../mainwindow.ui" line="1512"/>
        <location filename="../mainwindow.ui" line="1526"/>
        <location filename="../mainwindow.ui" line="4492"/>
        <location filename="../mainwindow.ui" line="4513"/>
        <location filename="../mainwindow.ui" line="4534"/>
        <location filename="../mainwindow.ui" line="4555"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5869"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5871"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5873"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5875"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5910"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5912"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5914"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5916"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6090"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6092"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6094"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6096"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="765"/>
        <location filename="../mainwindow.ui" line="1484"/>
        <location filename="../mainwindow.ui" line="4506"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5870"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5911"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6091"/>
        <source>Y:</source>
        <translation>Y:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4527"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6093"/>
        <source>Dist X:</source>
        <translation>ΔX:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4548"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6095"/>
        <source>Dist Y:</source>
        <translation>ΔY:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5475"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6149"/>
        <source>First Torque</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4091"/>
        <location filename="../mainwindow.ui" line="4754"/>
        <location filename="../mainwindow.ui" line="4786"/>
        <location filename="../mainwindow.ui" line="4818"/>
        <location filename="../mainwindow.ui" line="6116"/>
        <location filename="../mainwindow.ui" line="6166"/>
        <location filename="../mainwindow.ui" line="6185"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6063"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6108"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6110"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6112"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6183"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6188"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6189"/>
        <source> A</source>
        <translation> А</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5443"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6147"/>
        <source>Last Torque</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6224"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6192"/>
        <source>Last Ext Current</source>
        <translation>Конечный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6217"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6191"/>
        <source>First Ext Current</source>
        <translation>Начальный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6152"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6186"/>
        <source>Ref Velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6502"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6199"/>
        <source>External Current:</source>
        <translation>Ток тормоза:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5073"/>
        <location filename="../mainwindow.ui" line="6519"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6119"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6201"/>
        <source>A</source>
        <translation>А</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7040"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6237"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7072"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6239"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6959"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6231"/>
        <source>Step Kp</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7079"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6240"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7086"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6241"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7033"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6236"/>
        <source>Step Frequency</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6927"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6230"/>
        <source>Kp sweep</source>
        <translation>Перебор Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7147"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6244"/>
        <source>Step Kd</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6991"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6233"/>
        <source>Kd sweep</source>
        <translation>Перебор Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7589"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6256"/>
        <source>Current Kp:</source>
        <translation>Текущий Kp:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7613"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6258"/>
        <source>Current Kd:</source>
        <translation>Текущий Kd:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7909"/>
        <location filename="../mainwindow.cpp" line="6620"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6276"/>
        <source>No actuator connected</source>
        <translation>Привод не подключён</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="251"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="253"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4078"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="6062"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="798"/>
        <source>Live Test was stopped: %1</source>
        <translation>Ручной режим остановлен: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="802"/>
        <source>Live Test stopped</source>
        <translation>Ручной режим остановлен</translation>
    </message>
    <message>
        <source>Saving plots is not available yet.</source>
        <translation type="vanished">Сохранение графиков пока недоступно.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="828"/>
        <location filename="../mainwindow.cpp" line="5494"/>
        <source>No file was selected.</source>
        <translation>Файл не выбран.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="852"/>
        <location filename="../mainwindow.cpp" line="5501"/>
        <source>Saved to %1.</source>
        <translation>Сохранено в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="854"/>
        <location filename="../mainwindow.cpp" line="5479"/>
        <location filename="../mainwindow.cpp" line="5503"/>
        <source>Save plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <source>Connect an actuator to open Live Test.</source>
        <translation type="vanished">Подключите привод, чтобы открыть Live Test.</translation>
    </message>
    <message>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before running Live Test.</source>
        <translation type="vanished">Привод сообщает об аварии (is_fault = 1). Устраните аварию перед запуском Live Test.</translation>
    </message>
    <message>
        <source>%1 temperature %2 °C is above the limit of %3 °C set in Preferences.</source>
        <translation type="vanished">Температура (%1) %2 °C выше предела %3 °C, заданного в Preferences.</translation>
    </message>
    <message>
        <source>Stator</source>
        <translation type="vanished">статор</translation>
    </message>
    <message>
        <source>Microcontroller</source>
        <translation type="vanished">микроконтроллер</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1713"/>
        <source>Starting...</source>
        <translation>Запуск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1716"/>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1719"/>
        <location filename="../mainwindow.cpp" line="2424"/>
        <location filename="../mainwindow.cpp" line="2819"/>
        <location filename="../mainwindow.cpp" line="3299"/>
        <location filename="../mainwindow.cpp" line="3698"/>
        <location filename="../mainwindow.cpp" line="4083"/>
        <location filename="../mainwindow.cpp" line="4748"/>
        <source>Stopping...</source>
        <translation>Остановка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1848"/>
        <source>No changes to write.</source>
        <translation>Нет изменений для записи.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1853"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>Запись %n регистра; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1871"/>
        <source>Some registers were not written</source>
        <translation>Часть регистров не записана</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1884"/>
        <source>Registers written.</source>
        <translation>Регистры записаны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1903"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>Тормоз не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1911"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>Датчик момента DYN-200 не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2003"/>
        <location filename="../mainwindow.cpp" line="2531"/>
        <location filename="../mainwindow.cpp" line="2918"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>Амплитуда должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2005"/>
        <location filename="../mainwindow.cpp" line="2534"/>
        <location filename="../mainwindow.cpp" line="2920"/>
        <source>The frequency must be greater than zero.</source>
        <translation>Частота должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2131"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>Привод не присылает телеметрию (voltbro.foc.State), поэтому проверке нечего записывать.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2137"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>Вал вращается со скоростью %1 рад/с. Дождитесь остановки вала перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2151"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>Вал находится в положении %1 %2. Задание по положению начинается с нуля, поэтому при старте проверки привод переместит вал в ноль.

Запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2191"/>
        <source>%1 h %2 min</source>
        <translation>%1 ч %2 мин</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2192"/>
        <source>%1 min %2 s</source>
        <translation>%1 мин %2 с</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2193"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="2206"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуту, заданного в «Параметрах».</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуты, заданного в «Параметрах».</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минут, заданного в «Параметрах».</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2210"/>
        <source>Start the test?</source>
        <translation>Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2211"/>
        <location filename="../mainwindow.cpp" line="4397"/>
        <source>Continue</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2223"/>
        <location filename="../mainwindow.cpp" line="2627"/>
        <location filename="../mainwindow.cpp" line="3071"/>
        <location filename="../mainwindow.cpp" line="3495"/>
        <location filename="../mainwindow.cpp" line="3902"/>
        <location filename="../mainwindow.cpp" line="4450"/>
        <source>Preparing...</source>
        <translation>Подготовка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2226"/>
        <location filename="../mainwindow.cpp" line="2633"/>
        <location filename="../mainwindow.cpp" line="3077"/>
        <location filename="../mainwindow.cpp" line="3499"/>
        <location filename="../mainwindow.cpp" line="3906"/>
        <location filename="../mainwindow.cpp" line="4454"/>
        <source>Finishing...</source>
        <translation>Завершение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2274"/>
        <source>Running: period %1/%2</source>
        <translation>Выполняется: период %1/%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2283"/>
        <location filename="../mainwindow.cpp" line="2678"/>
        <location filename="../mainwindow.cpp" line="3142"/>
        <location filename="../mainwindow.cpp" line="3566"/>
        <location filename="../mainwindow.cpp" line="3960"/>
        <source>Cancelled.</source>
        <translation>Отменено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2286"/>
        <location filename="../mainwindow.cpp" line="2681"/>
        <location filename="../mainwindow.cpp" line="3145"/>
        <location filename="../mainwindow.cpp" line="3569"/>
        <location filename="../mainwindow.cpp" line="3963"/>
        <source>The test did not start.</source>
        <translation>Проверка не запустилась.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2291"/>
        <location filename="../mainwindow.cpp" line="2686"/>
        <location filename="../mainwindow.cpp" line="3149"/>
        <location filename="../mainwindow.cpp" line="3573"/>
        <location filename="../mainwindow.cpp" line="3968"/>
        <source>The test did not start: %1</source>
        <translation>Проверка не запустилась: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2307"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>Исходные значения kt, kp, ki и kd, возможно, не были восстановлены: %1

Проверьте их в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2323"/>
        <location filename="../mainwindow.cpp" line="2706"/>
        <location filename="../mainwindow.cpp" line="3173"/>
        <location filename="../mainwindow.cpp" line="3601"/>
        <location filename="../mainwindow.cpp" line="3990"/>
        <location filename="../mainwindow.cpp" line="4598"/>
        <source>Stopped.</source>
        <translation>Остановлено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2324"/>
        <location filename="../mainwindow.cpp" line="2707"/>
        <location filename="../mainwindow.cpp" line="3174"/>
        <location filename="../mainwindow.cpp" line="3602"/>
        <location filename="../mainwindow.cpp" line="3991"/>
        <location filename="../mainwindow.cpp" line="4598"/>
        <source>Stopped: %1</source>
        <translation>Остановлено: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2328"/>
        <source>Trajectory Response stopped</source>
        <translation>Отработка траектории остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2167"/>
        <source>The test was stopped before the end.</source>
        <translation>Проверка остановлена до завершения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="631"/>
        <source>Shaded: the averaged part of each half-wave. kt is set to 1.0 for the test and restored afterwards.</source>
        <translation>Заливка — усредняемая часть каждой полуволны. На время испытания kt = 1.0, затем значение восстанавливается.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2084"/>
        <source>The torque sensor is not connected, so the torque_dyno column will be empty.

%1

Start the test anyway?</source>
        <translation>Датчик момента не подключён, поэтому колонка torque_dyno будет пустой.

%1

Всё равно запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2168"/>
        <source>The test was stopped: %1</source>
        <translation>Проверка остановлена: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2169"/>
        <source>Save the data collected so far?</source>
        <translation>Сохранить уже собранные данные?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2329"/>
        <location filename="../mainwindow.cpp" line="2712"/>
        <location filename="../mainwindow.cpp" line="3178"/>
        <location filename="../mainwindow.cpp" line="3606"/>
        <location filename="../mainwindow.cpp" line="3995"/>
        <location filename="../mainwindow.cpp" line="4602"/>
        <source>Stopped; the data were discarded.</source>
        <translation>Остановлено, данные не сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2348"/>
        <location filename="../mainwindow.cpp" line="2729"/>
        <location filename="../mainwindow.cpp" line="3192"/>
        <location filename="../mainwindow.cpp" line="3624"/>
        <location filename="../mainwindow.cpp" line="4011"/>
        <location filename="../mainwindow.cpp" line="4617"/>
        <source>Calculating...</source>
        <translation>Расчёт...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2356"/>
        <location filename="../mainwindow.cpp" line="2742"/>
        <location filename="../mainwindow.cpp" line="3216"/>
        <location filename="../mainwindow.cpp" line="3630"/>
        <location filename="../mainwindow.cpp" line="4017"/>
        <location filename="../mainwindow.cpp" line="4624"/>
        <source>Saving...</source>
        <translation>Сохранение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2369"/>
        <location filename="../mainwindow.cpp" line="2756"/>
        <location filename="../mainwindow.cpp" line="3235"/>
        <location filename="../mainwindow.cpp" line="3643"/>
        <location filename="../mainwindow.cpp" line="4031"/>
        <location filename="../mainwindow.cpp" line="4648"/>
        <source>The test could not be saved.</source>
        <translation>Не удалось сохранить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2371"/>
        <location filename="../mainwindow.cpp" line="2758"/>
        <location filename="../mainwindow.cpp" line="3237"/>
        <location filename="../mainwindow.cpp" line="3645"/>
        <location filename="../mainwindow.cpp" line="4033"/>
        <location filename="../mainwindow.cpp" line="4650"/>
        <source>The test could not be saved: %1</source>
        <translation>Не удалось сохранить проверку: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2373"/>
        <location filename="../mainwindow.cpp" line="2763"/>
        <location filename="../mainwindow.cpp" line="3242"/>
        <location filename="../mainwindow.cpp" line="3654"/>
        <location filename="../mainwindow.cpp" line="4042"/>
        <location filename="../mainwindow.cpp" line="4665"/>
        <source>Done: %1</source>
        <translation>Готово: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2374"/>
        <location filename="../mainwindow.cpp" line="2781"/>
        <location filename="../mainwindow.cpp" line="3261"/>
        <location filename="../mainwindow.cpp" line="3668"/>
        <location filename="../mainwindow.cpp" line="4051"/>
        <location filename="../mainwindow.cpp" line="4689"/>
        <source>Test saved to %1.</source>
        <translation>Проверка сохранена в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2425"/>
        <location filename="../mainwindow.cpp" line="2820"/>
        <location filename="../mainwindow.cpp" line="3300"/>
        <location filename="../mainwindow.cpp" line="3699"/>
        <location filename="../mainwindow.cpp" line="4084"/>
        <location filename="../mainwindow.cpp" line="4749"/>
        <source>Stop Test</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2428"/>
        <location filename="../mainwindow.cpp" line="2823"/>
        <location filename="../mainwindow.cpp" line="3303"/>
        <location filename="../mainwindow.cpp" line="3702"/>
        <location filename="../mainwindow.cpp" line="4087"/>
        <location filename="../mainwindow.cpp" line="4715"/>
        <location filename="../mainwindow.cpp" line="4752"/>
        <source>Ready</source>
        <translation>Готово к запуску</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2538"/>
        <location filename="../mainwindow.cpp" line="2923"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>Конечная частота не может быть меньше начальной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2540"/>
        <location filename="../mainwindow.cpp" line="2925"/>
        <location filename="../mainwindow.cpp" line="2934"/>
        <location filename="../mainwindow.cpp" line="2939"/>
        <location filename="../mainwindow.cpp" line="3394"/>
        <location filename="../mainwindow.cpp" line="3796"/>
        <location filename="../mainwindow.cpp" line="4191"/>
        <source>The step must be greater than zero.</source>
        <translation>Шаг должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2667"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>Шаг %1/%2: %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2711"/>
        <source>Frequency Response stopped</source>
        <translation>АФЧХ: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2768"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>Полоса пропускания выше максимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2772"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>Полоса пропускания ниже минимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2775"/>
        <source>No frequency could be measured.</source>
        <translation>Не удалось измерить ни одной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2932"/>
        <source>The last Kp must not be below the first one.</source>
        <translation>Конечный Kp не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2937"/>
        <source>The last Kd must not be below the first one.</source>
        <translation>Конечный Kd не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2947"/>
        <source>The grid has %1 pairs of gains; at most %2 can be run. Make the Kp or Kd step larger.</source>
        <translation>В сетке %1 пар коэффициентов, допускается не больше %2. Увеличьте шаг Kp или Kd.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3001"/>
        <source>Runs: %1 (%2 Kp × %3 Kd) · Frequencies per run: %4 · Duration: up to %5</source>
        <translation>Прогонов: %1 (%2 Kp × %3 Kd) · Частот в прогоне: %4 · Длительность: до %5</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3119"/>
        <source>Kp %1, Kd %2 — %3 Hz (pair %4/%5)</source>
        <translation>Kp %1, Kd %2 — %3 Гц (пара %4/%5)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3177"/>
        <source>Bandwidth stopped</source>
        <translation>Полоса пропускания: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3246"/>
        <source>Best: Kp %1, Kd %2 — %3 Hz</source>
        <translation>Лучшая пара: Kp %1, Kd %2 — %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3251"/>
        <source>No bandwidth could be determined.</source>
        <translation>Не удалось определить полосу пропускания ни для одной пары.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3388"/>
        <source>The current must be greater than zero.</source>
        <translation>Ток должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3392"/>
        <location filename="../mainwindow.cpp" line="4189"/>
        <source>The last current must not be below the first one.</source>
        <translation>Конечный ток не может быть меньше начального.</translation>
    </message>
    <message>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set the current.</source>
        <translation type="vanished">Передаточное отношение привода (gear) ещё не известно, а без него нельзя задать ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3440"/>
        <location filename="../mainwindow.cpp" line="3843"/>
        <source>The test measures the torque with the DYN-200 torque sensor, which is not connected.

%1</source>
        <translation>Проверка измеряет момент датчиком DYN-200, а он не подключён.

%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3451"/>
        <source>The motor is driven with current in both directions, and the brake is not used: make sure the shaft is held.

kt is set to 1.0 for the test and restored afterwards.

Start the test?</source>
        <translation>На двигатель подаётся ток в обоих направлениях, тормоз не используется: убедитесь, что вал зафиксирован.

На время проверки kt устанавливается в 1.0, после неё исходное значение восстанавливается.

Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3555"/>
        <source>Step %1/%2: %3 A</source>
        <translation>Шаг %1/%2: %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3591"/>
        <location filename="../mainwindow.cpp" line="4547"/>
        <source>The original value of kt may not have been written back: %1

Check it in the Live Test panel.</source>
        <translation>Исходное значение kt, возможно, не восстановлено: %1

Проверьте его в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3605"/>
        <source>Get k_t stopped</source>
        <translation>Получение k_t остановлено</translation>
    </message>
    <message>
        <source>k_t: %1 (+), %2 (-), mean %3 N·m/A</source>
        <translation type="vanished">k_t: %1 (+), %2 (−), среднее %3 Н·м/А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3661"/>
        <source>The torque constant could not be measured in both directions.</source>
        <translation>Не удалось измерить моментную постоянную в обоих направлениях.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3665"/>
        <source>k_t is negative: check the sign of the torque scale in Preferences.</source>
        <translation>k_t отрицательна: проверьте знак коэффициента момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4196"/>
        <source>Select at least one stage.</source>
        <translation>Выберите хотя бы один этап.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4250"/>
        <source>These testbench devices are not connected: %1.

%2</source>
        <translation>Не подключены устройства стенда: %1.

%2</translation>
    </message>
    <message>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set and measure the current.</source>
        <translation type="vanished">Передаточное число привода (gear) ещё неизвестно, а без него проверка не может задавать и измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4282"/>
        <source>The torque constant of the actuator (kt) is not known yet, and the test needs it to measure the current.</source>
        <translation>Моментная постоянная привода (kt) ещё неизвестна, а без неё проверка не может измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4288"/>
        <source>The stall current limit is zero: check max_i of the actuator and the stall settings in Preferences.</source>
        <translation>Предел тока стопорения равен нулю: проверьте max_i привода и параметры стопорения в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4305"/>
        <source>The selected stages need testbench devices that are not connected: %1.

%2</source>
        <translation>Для выбранных этапов нужны устройства стенда, которые не подключены: %1.

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4367"/>
        <source>Disconnect the actuator shaft from the brake so that it turns without load. Make sure the shaft is free and nothing gets in the way of its rotation. Press Continue to measure the no-load characteristics.</source>
        <translation>Разомкните механическую связь вала привода с тормозом, чтобы вал вращался без нагрузки. Убедитесь, что вал свободен и ничто не мешает вращению. Нажмите «Продолжить» для снятия характеристик холостого хода.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4372"/>
        <source>Connect the brake to the actuator shaft through the coupling and the torque sensor. Press Continue to measure the load characteristic.</source>
        <translation>Подключите тормоз к валу привода через муфту и датчик момента. Нажмите «Продолжить» для снятия нагрузочной характеристики.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4377"/>
        <source>Remove the brake and fit a mechanical stop in its place that locks the shaft rigidly. Press Continue to measure the stall characteristics.</source>
        <translation>Снимите тормоз и установите вместо него механический стопор, жёстко фиксирующий вал. Нажмите «Продолжить» для снятия характеристик стопорения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4380"/>
        <source>The actuator will stand under current without turning and heats up quickly. The current rises in %1 steps of %2 s up to %3 A; kt is set to 1.0 for the stage and restored afterwards.</source>
        <translation>Привод будет стоять под током без вращения и быстро нагреваться. Ток растёт %1 ступенями по %2 с до %3 А; на время этапа kt устанавливается равным 1.0, затем восстанавливается.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4398"/>
        <source>Skip stage</source>
        <translation>Пропустить этап</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4399"/>
        <source>Abort test</source>
        <translation>Прервать проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4418"/>
        <location filename="../mainwindow.cpp" line="4419"/>
        <source>The actuator is no longer connected.</source>
        <translation>Привод больше не подключён.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4513"/>
        <source>%1 A (%2/%3)</source>
        <translation>%1 А (%2/%3)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4530"/>
        <source>The stage did not start: %1</source>
        <translation>Этап не запустился: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4596"/>
        <source>No stage was run.</source>
        <translation>Ни один этап не выполнен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4601"/>
        <source>Performance stopped</source>
        <translation>Проверка «Производительность» остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4668"/>
        <source>No-load: %1 %2, %3 A</source>
        <translation>Холостой ход: %1 %2, %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4673"/>
        <source>Max efficiency: %1 % at %2 N·m</source>
        <translation>Макс. КПД: %1 % при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4676"/>
        <source>Max power: %1 W at %2 N·m</source>
        <translation>Макс. мощность: %1 Вт при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4681"/>
        <source>Stall: %1 N·m, %2 A</source>
        <translation>Стопор: %1 Н·м, %2 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4685"/>
        <source>The torque is negative: check the sign of the torque scale in Preferences.</source>
        <translation>Момент отрицательный: проверьте знак коэффициента момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4725"/>
        <source>no-load</source>
        <translation>холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4728"/>
        <source>loaded</source>
        <translation>нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4731"/>
        <source>stall</source>
        <translation>стопор</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4734"/>
        <source>Stage %1/%2: %3</source>
        <translation>Этап %1/%2: %3</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4800"/>
        <source>Test results</source>
        <translation>Результаты проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4904"/>
        <source>The test being compared</source>
        <translation>Основная проверка сравнения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5022"/>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5023"/>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5040"/>
        <location filename="../mainwindow.cpp" line="5058"/>
        <source>Rename test</source>
        <translation>Переименование проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5041"/>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5072"/>
        <source>Renamed to %1.</source>
        <translation>Переименовано в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5084"/>
        <location filename="../mainwindow.cpp" line="5114"/>
        <source>Delete test</source>
        <translation>Удаление проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5085"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>Удалить проверку «%1» (%2 %3) со всеми её файлами?

Папка удаляется безвозвратно, без перемещения в корзину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5112"/>
        <source>Deleted %1.</source>
        <translation>Удалено: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5196"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>Эти значения исходной проверки выходят за пределы, допустимые сейчас, и были скорректированы:
%1

Проверьте их перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5448"/>
        <source>Write the mean torque constant of this test into the kt register of the actuator?

Current value: %1
New value: %2</source>
        <translation>Записать среднюю моментную постоянную этой проверки в регистр kt привода?

Текущее значение: %1
Новое значение: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5462"/>
        <source>Writing k_t = %1 into the actuator.</source>
        <translation>Запись k_t = %1 в привод.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5476"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 уже существует. Перезаписать?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5477"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>Эти файлы уже существуют:
%1

Перезаписать их?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5577"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>Это основная проверка сравнения. Выберите другую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5581"/>
        <location filename="../mainwindow.cpp" line="6942"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>Сравнивать можно только проверки одного типа.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5856"/>
        <source>The connection to the actuator is not active.

Connect now? The test starts as soon as the actuator is ready.</source>
        <translation>Нет подключения к приводу.

Подключиться сейчас? Проверка начнётся, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5858"/>
        <source>The connection to the actuator is not active.

Connect now? %1 opens as soon as the actuator is ready.</source>
        <translation>Нет подключения к приводу.

Подключиться сейчас? «%1» откроется, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5926"/>
        <source>The actuator has not reported its state in time. Try again once its readings appear in the header.</source>
        <translation>Привод не сообщил своё состояние вовремя. Повторите попытку, когда его показания появятся в верхней панели.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5943"/>
        <source>Connected. The actuator&apos;s limits and registers changed some of the conditions: check them and press Run Test.</source>
        <translation>Подключено. Пределы и регистры привода изменили часть условий: проверьте их и нажмите кнопку «Пуск».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6713"/>
        <source>Node ID: %1, Model: %2</source>
        <translation>Node ID: %1, модель: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6718"/>
        <source>Node ID: %1, restarting</source>
        <translation>Node ID: %1, перезапуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6721"/>
        <source>No actuator answered on %1.</source>
        <translation>Ни один привод не ответил на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6737"/>
        <source>Node ID: %1</source>
        <translation>ID узла: %1</translation>
    </message>
    <message>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation type="vanished">Сравнивать можно только проверки с той же формой сигнала (%1).</translation>
    </message>
    <message>
        <source>Runs: %1 (%2 Kp × %3 Kd)
Frequencies per run: %4
Duration: up to %5</source>
        <translation type="vanished">Прогонов: %1 (%2 Kp × %3 Kd)
Частот в прогоне: %4
Длительность: до %5</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3256"/>
        <source>Pairs with the bandwidth outside the swept range: %1. The end of the range was recorded for them.</source>
        <translation>Пар, у которых полоса пропускания вне диапазона частот: %1. Для них записана граница диапазона.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5799"/>
        <location filename="../mainwindow.cpp" line="6772"/>
        <source>Disconnect</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5773"/>
        <location filename="../mainwindow.cpp" line="5799"/>
        <location filename="../mainwindow.cpp" line="6615"/>
        <location filename="../mainwindow.cpp" line="6773"/>
        <location filename="../mainwindow.cpp" line="6931"/>
        <location filename="../mainwindow.cpp" line="6956"/>
        <source>Connecting...</source>
        <translation>Подключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="255"/>
        <source>Bus Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="589"/>
        <location filename="../mainwindow.cpp" line="614"/>
        <source>Duration: %1</source>
        <translation>Длительность: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="598"/>
        <source>%1 frequencies · Duration: %2</source>
        <translation>Частот: %1 · Длительность: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="615"/>
        <source>One of %1 runs · %2 each</source>
        <translation>Один прогон из %1 · %2 каждый</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="627"/>
        <location filename="../mainwindow.cpp" line="644"/>
        <source>Steps: %1 · Duration: %2</source>
        <translation>Ступеней: %1 · Длительность: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="648"/>
        <source>Shaded: the averaged part of each direction. The torque is commanded with the kt the actuator holds.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="663"/>
        <source>Stages: %1 · Duration: %2 + bench setup</source>
        <translation>Стадий: %1 · Длительность: %2 + сборка стенда</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3656"/>
        <source>k_t: %1 N·m/A (max error %2 %), %3 (+), %4 (-)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3790"/>
        <source>The torque must be greater than zero.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3794"/>
        <source>The last torque must not be below the first one.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3855"/>
        <source>The motor is driven with torque in both directions, and the brake is not used: make sure the shaft is held.

The torque is commanded with the kt the actuator holds now (%1 N·m/A).

Start the test?</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3949"/>
        <source>Step %1/%2: %3 N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3994"/>
        <source>Torque Deviation stopped</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4044"/>
        <source>Max deviation: %1 N·m (%2 %) CW, %3 N·m (%4 %) CCW</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4048"/>
        <source>The torque could not be measured in either direction.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5654"/>
        <source>Resume</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5654"/>
        <source>Pause</source>
        <translation>Пауза</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5770"/>
        <location filename="../mainwindow.cpp" line="5799"/>
        <location filename="../mainwindow.cpp" line="6611"/>
        <location filename="../mainwindow.cpp" line="6771"/>
        <source>Disconnecting...</source>
        <translation>Отключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5776"/>
        <source>Connected to actuator node %1</source>
        <translation>Подключено к приводу, узел %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5781"/>
        <location filename="../mainwindow.cpp" line="6624"/>
        <source>The actuator is restarting</source>
        <translation>Привод перезапускается</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5782"/>
        <source>Connected, no actuator found</source>
        <translation>Подключено, привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5785"/>
        <location filename="../mainwindow.cpp" line="6679"/>
        <source>Not connected</source>
        <translation>Не подключено</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5825"/>
        <location filename="../mainwindow.cpp" line="5833"/>
        <location filename="../mainwindow.cpp" line="6137"/>
        <location filename="../mainwindow.cpp" line="6168"/>
        <source>Connection failed</source>
        <translation>Ошибка подключения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5826"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>CAN-интерфейс привода не выбран. Выберите его в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5834"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

Проверьте интерфейс или выберите другой в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5841"/>
        <location filename="../mainwindow.cpp" line="6616"/>
        <source>Listening for actuators on %1...</source>
        <translation>Поиск приводов на %1...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5974"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>Остановка проверки перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5977"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>Остановка ручного режима перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5989"/>
        <source>Disconnected.</source>
        <translation>Отключено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6037"/>
        <source>The connection to the testbench board was lost: %1</source>
        <translation>Потеряна связь с платой стенда: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6039"/>
        <source>The torque sensor stopped sending readings: %1</source>
        <translation>Датчик момента перестал присылать показания: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6045"/>
        <source>Torque sensor lost</source>
        <translation>Датчик момента потерян</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6046"/>
        <source>%1

The plot has been switched to Torque.</source>
        <translation>%1

График переключён на «Момент».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6092"/>
        <source>The direction of the actuator (ang_dir) is not known, so the sign of the DYN-200 torque cannot be matched to it.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6111"/>
        <location filename="../mainwindow.cpp" line="6148"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>Ни один привод VBDrive не ответил на %1 за %2 с.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6118"/>
        <location filename="../mainwindow.cpp" line="6122"/>
        <source>These devices are not connected: %1.</source>
        <translation>Не подключены устройства: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6156"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>Другие узлы Cyphal на шине: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6190"/>
        <source>Connected to the testbench board; no actuator found on %1.</source>
        <translation>Подключено к плате стенда; на %1 привод не найден.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="6192"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>Подключено к %1: найден %n привод.</numerusform>
            <numerusform>Подключено к %1: найдено %n привода.</numerusform>
            <numerusform>Подключено к %1: найдено %n приводов.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6202"/>
        <source>node %1 (%2)</source>
        <translation>узел %1 (%2)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6205"/>
        <source>Actuator fault</source>
        <translation>Авария привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6206"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>Эти приводы сообщают об аварии (is_fault = 1): %1.

Проверки на них нельзя запускать, пока авария не устранена.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6221"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>Привод %1 (узел %2) появился на шине и сообщает об аварии.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6224"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>Привод %1 (узел %2) появился на шине.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6304"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6357"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>Привод (узел %1) перестал отправлять heartbeat.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6381"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод %1 (узел %2) перестал отвечать после записи регистров; ожидание его перезапуска...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6402"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>Привод %1 (узел %2) перестал отправлять heartbeat. Соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6411"/>
        <source>Connection lost</source>
        <translation>Связь потеряна</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6429"/>
        <source>Actuator node %1 is back.</source>
        <translation>Привод (узел %1) снова на связи.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6569"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6101"/>
        <source>actuator</source>
        <translation>привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4247"/>
        <location filename="../mainwindow.cpp" line="4299"/>
        <location filename="../mainwindow.cpp" line="4300"/>
        <location filename="../mainwindow.cpp" line="6103"/>
        <source>torque sensor</source>
        <translation>датчик момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4245"/>
        <location filename="../mainwindow.cpp" line="4296"/>
        <location filename="../mainwindow.cpp" line="4297"/>
        <location filename="../mainwindow.cpp" line="6105"/>
        <source>brake</source>
        <translation>тормоз</translation>
    </message>
    <message>
        <source>Actuator and all the testbench devices are connected</source>
        <translation type="vanished">Привод и все устройства стенда подключены</translation>
    </message>
    <message>
        <source>You can start any test you want</source>
        <translation type="vanished">Можно запускать любую проверку</translation>
    </message>
    <message>
        <source>You also can view previous results</source>
        <translation type="vanished">Также можно просмотреть предыдущие результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6126"/>
        <location filename="../mainwindow.cpp" line="6631"/>
        <source>Testbench is not fully ready</source>
        <translation>Стенд готов не полностью</translation>
    </message>
    <message>
        <source>These devices are not connected: %1</source>
        <translation type="vanished">Не подключены устройства: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6128"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>Проверьте физическое подключение или настройте устройства в окне «Параметры»</translation>
    </message>
    <message>
        <source>This test is not available yet.</source>
        <translation type="vanished">Эта проверка пока недоступна.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6884"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>Подключитесь к приводу, чтобы повторить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6915"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>Просмотр результатов проверок этого типа пока недоступен.</translation>
    </message>
    <message>
        <source>Connect to the actuator to start a new test.</source>
        <translation type="vanished">Подключитесь к приводу, чтобы начать новую проверку.</translation>
    </message>
    <message>
        <source>Connect to the actuator to run the test.</source>
        <translation type="vanished">Подключите привод, чтобы запустить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5915"/>
        <location filename="../mainwindow.cpp" line="6933"/>
        <location filename="../mainwindow.cpp" line="6963"/>
        <source>No actuator found.</source>
        <translation>Привод не найден.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6907"/>
        <location filename="../mainwindow.cpp" line="6965"/>
        <source>The actuator is busy.</source>
        <translation>Привод занят.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6612"/>
        <source>The link closes once the actuator has been switched off.</source>
        <translation>Связь будет закрыта, как только привод будет выключен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6621"/>
        <source>Connect to start a new test. Previous results can be viewed without a connection.</source>
        <translation>Подключитесь, чтобы начать новую проверку. Предыдущие результаты можно смотреть без подключения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6625"/>
        <source>It is picked up again as soon as it is back on the bus.</source>
        <translation>Он будет подхвачен снова, как только вернётся на шину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6627"/>
        <source>No actuator found</source>
        <translation>Привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6628"/>
        <source>An actuator is picked up as soon as it appears on %1.</source>
        <translation>Привод будет подхвачен, как только появится на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6632"/>
        <source>Tests that need the missing devices are not available. Check the physical connection or configure the devices below.</source>
        <translation>Проверки, которым нужны отсутствующие устройства, недоступны. Проверьте физическое подключение или настройте устройства ниже.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6637"/>
        <source>Testbench is ready</source>
        <translation>Стенд готов</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6638"/>
        <source>Choose a test in the New Test list on the left.</source>
        <translation>Выберите проверку в списке «Новая проверка» слева.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6663"/>
        <source>%1: %2, %3 %4</source>
        <translation>%1: %2, %3 %4</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6687"/>
        <source>%1 (actuator)</source>
        <translation>%1 (привод)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6688"/>
        <source>%1 (actuator), %2 (testbench)</source>
        <translation>%1 (привод), %2 (стенд)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6724"/>
        <location filename="../mainwindow.cpp" line="6734"/>
        <source>Searching...</source>
        <translation>Поиск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6900"/>
        <source>Connect an actuator to write k_t into it.</source>
        <translation>Подключите привод, чтобы записать в него k_t.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6902"/>
        <source>This test has no mean torque constant.</source>
        <translation>У этой проверки нет средней моментной постоянной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6904"/>
        <source>The mean torque constant of this test is not positive: check the sign of the torque scale in Preferences.</source>
        <translation>Средняя моментная постоянная этой проверки не положительна: проверьте знак масштаба момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6935"/>
        <source>Waiting for the actuator.</source>
        <translation>Ожидание привода.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6954"/>
        <source>The test starts once the actuator is ready.</source>
        <translation>Проверка начнётся, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6959"/>
        <source>Not connected: Run Test connects to the actuator first.</source>
        <translation>Привод не подключён: нажав на кнопку «Пуск» сначала произойдет подключение к приводу.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6967"/>
        <source>Another test is running.</source>
        <translation>Выполняется другая проверка.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6969"/>
        <source>The previous test is still being saved.</source>
        <translation>Предыдущая проверка ещё сохраняется.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6960"/>
        <location filename="../mainwindow.cpp" line="6971"/>
        <source>Correct the conditions marked in red.</source>
        <translation>Исправьте условия, отмеченные красным.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6999"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Отработка траектории». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7008"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «АФЧХ». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7017"/>
        <source>A Bandwidth test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Полоса пропускания». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7026"/>
        <source>A Get k_t test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Получение k_t». Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7035"/>
        <source>A Torque Deviation test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7044"/>
        <source>A Performance test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Производительность». Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7059"/>
        <source>Stopping the test before closing...</source>
        <translation>Остановка проверки перед закрытием...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="7060"/>
        <source>Stopping Live Test before closing...</source>
        <translation>Остановка ручного режима перед закрытием...</translation>
    </message>
</context>
<context>
    <name>PerfPreview</name>
    <message>
        <location filename="../ui/perf_preview.cpp" line="28"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="95"/>
        <source>Stage</source>
        <translation>Стадия</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="95"/>
        <source>Set-points</source>
        <translation>Уставки</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="96"/>
        <source>Steps</source>
        <translation>Ступени</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="96"/>
        <source>Duration</source>
        <translation>Длительность</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="65"/>
        <source>%1 %2 %3 · Kd %4</source>
        <translation>%1 %2 %3 · Kd %4</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="71"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="71"/>
        <source>Free shaft</source>
        <translation>Свободный вал</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="74"/>
        <source>Loaded</source>
        <translation>Нагрузка</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="75"/>
        <source>Brake, torque sensor</source>
        <translation>Тормоз, датчик момента</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="76"/>
        <source>Brake %1 → %2 A, step %3 A</source>
        <translation>Тормоз %1 → %2 А, шаг %3 А</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="84"/>
        <source>Motor current %1 → %2 A, %3 each</source>
        <translation>Ток мотора %1 → %2 А, по %3</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="89"/>
        <source>Limited by max_i</source>
        <translation>Ограничено max_i</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="90"/>
        <source>Stall</source>
        <translation>Стопор</translation>
    </message>
    <message>
        <location filename="../ui/perf_preview.cpp" line="91"/>
        <source>Locked shaft, torque sensor</source>
        <translation>Заблокированный вал, датчик момента</translation>
    </message>
</context>
<context>
    <name>PerformanceSession</name>
    <message>
        <location filename="../control/performance_session.cpp" line="51"/>
        <source>The testbench board stopped answering, so the brake can be neither set nor released.</source>
        <translation>Плата стенда перестала отвечать, поэтому тормоз нельзя ни задать, ни отпустить.</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="54"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>Датчик момента перестал передавать данные, а без него проверка невозможна.</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="85"/>
        <source>The shaft moved by %1 rad during the stall: it is not locked.</source>
        <translation>Во время стопорения вал сместился на %1 рад: он не зафиксирован.</translation>
    </message>
    <message>
        <source>The shaft turned at %1 rad/s during the stall: it is not locked.</source>
        <translation type="vanished">Во время стопорения вал вращался со скоростью %1 рад/с: он не зафиксирован.</translation>
    </message>
</context>
<context>
    <name>PreferencesDialog</name>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="14"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="39"/>
        <source>Interface</source>
        <translation>Интерфейс</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="56"/>
        <source>Language:</source>
        <translation>Язык:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="66"/>
        <source>Theme:</source>
        <translation>Тема:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="74"/>
        <source>Dark</source>
        <translation>Тёмная</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="79"/>
        <source>Light</source>
        <translation>Светлая</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="87"/>
        <source>Font size:</source>
        <translation>Размер шрифта:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="100"/>
        <location filename="../ui/preferences_dialog.ui" line="286"/>
        <source> pt</source>
        <translation> пт</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="107"/>
        <source>Angle units:</source>
        <translation>Единицы измерения угла:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="115"/>
        <source>Radians</source>
        <translation>Радианы</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="120"/>
        <source>Degrees</source>
        <translation>Градусы</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="128"/>
        <source>Decimal places in results:</source>
        <translation>Знаков после запятой в результатах:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="161"/>
        <source>Plots</source>
        <translation>Графики</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="178"/>
        <source>Plot refresh rate during a test:</source>
        <translation>Частота обновления графика во время проверки:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="191"/>
        <location filename="../ui/preferences_dialog.ui" line="813"/>
        <source> Hz</source>
        <translation> Гц</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="198"/>
        <source>Time window:</source>
        <translation>Окно времени:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="217"/>
        <location filename="../ui/preferences_dialog.ui" line="243"/>
        <location filename="../ui/preferences_dialog.ui" line="1005"/>
        <source> s</source>
        <translation> с</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="224"/>
        <source>Maximum time in live plot:</source>
        <translation>Максимальное время на онлайн-графике:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="246"/>
        <source>How much history a live plot keeps. A paused plot can be scrolled back over it.</source>
        <translation>Сколько истории хранит график реального времени. На паузе график можно прокрутить назад в этих пределах.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="253"/>
        <source>Line width:</source>
        <translation>Толщина линий:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="266"/>
        <source> px</source>
        <translation> пикс.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="273"/>
        <source>Plot font size:</source>
        <translation>Размер шрифта графиков:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="293"/>
        <source>Default save format:</source>
        <translation>Формат сохранения по умолчанию:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="324"/>
        <source>Default save DPI:</source>
        <translation>DPI сохранения по умолчанию:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="376"/>
        <source>Connection</source>
        <translation>Подключение</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="393"/>
        <source>Actuator</source>
        <translation>Привод</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="403"/>
        <location filename="../ui/preferences_dialog.ui" line="480"/>
        <source>CAN interface:</source>
        <translation>CAN-интерфейс:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="418"/>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="421"/>
        <source>Scan the system for CAN FD interfaces again</source>
        <translation>Заново найти CAN FD интерфейсы в системе</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="430"/>
        <source>Local node ID:</source>
        <translation>Собственный Node ID:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="443"/>
        <location filename="../ui/preferences_dialog.cpp" line="308"/>
        <source>Node ID this application announces on the CAN bus. It must not collide with any device.</source>
        <translation>Node ID, под которым программа работает на CAN-шине. Не должен совпадать ни с одним устройством.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="450"/>
        <source>Connect automatically at startup</source>
        <translation>Подключаться автоматически при запуске</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="453"/>
        <source>Opens the last used CAN interface and selects the last used actuator when the program starts.</source>
        <translation>При запуске программы открывает последний CAN-интерфейс и выбирает последний привод.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="470"/>
        <source>Testbench board (torque sensor and brake)</source>
        <translation>Плата стенда (датчик момента и тормоз)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="490"/>
        <source>Node ID:</source>
        <translation>ID узла:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="507"/>
        <source>External torque subject ID:</source>
        <translation>Subject ID внешнего момента:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="524"/>
        <source>External velocity subject ID:</source>
        <translation>Subject ID внешней скорости:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="541"/>
        <source>Brake command subject ID:</source>
        <translation>Subject ID команды тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="558"/>
        <source>Torque scale:</source>
        <translation>Коэффициент момента:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="577"/>
        <source>Raw torque sensor reading is multiplied by this factor to get N·m.</source>
        <translation>Сырое показание датчика момента умножается на этот коэффициент, чтобы получить Н·м.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="584"/>
        <source>Velocity scale:</source>
        <translation>Коэффициент скорости:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="603"/>
        <source>Raw torque sensor velocity reading is multiplied by this factor to get rad/s.</source>
        <translation>Сырое показание скорости с датчика момента умножается на этот коэффициент, чтобы получить рад/с.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="610"/>
        <source>Torque sensor limit:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="617"/>
        <source> N·m</source>
        <translation type="unfinished"> Н·м</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="635"/>
        <source>The physical range of the torque sensor. Readings beyond ±this value are glitches and are dropped.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="642"/>
        <source>Brake current offset:</source>
        <translation>Смещение тока тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="649"/>
        <location filename="../ui/preferences_dialog.ui" line="707"/>
        <location filename="../ui/preferences_dialog.ui" line="956"/>
        <source> A</source>
        <translation> А</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="664"/>
        <location filename="../ui/preferences_dialog.ui" line="693"/>
        <source>The brake current is sent to the brake regulator as (current + offset) / divisor. Releasing the brake always sends 0.</source>
        <translation>Ток тормоза отправляется на стабилизатор тока как (ток + смещение) / делитель. При снятии тормоза всегда отправляется 0.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="671"/>
        <source>Brake current divisor:</source>
        <translation>Делитель тока тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="700"/>
        <source>Maximum brake current:</source>
        <translation>Максимальный ток тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="725"/>
        <source>The highest brake current that can be entered on the Live Test panel.</source>
        <translation>Наибольший ток тормоза, который можно ввести в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="748"/>
        <source>Storage</source>
        <translation>Хранение</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="765"/>
        <source>recent_tests folder:</source>
        <translation>Папка recent_tests:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="777"/>
        <source>Default location</source>
        <translation>Расположение по умолчанию</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="784"/>
        <source>Browse...</source>
        <translation>Обзор...</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="793"/>
        <source>Ask for confirmation before deleting a test</source>
        <translation>Запрашивать подтверждение перед удалением проверки</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="800"/>
        <source>Test data logging rate:</source>
        <translation>Частота записи данных проверки:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="816"/>
        <source>How often test data is written to the result files. 1000 Hz keeps every sample.</source>
        <translation>Как часто данные проверки пишутся в файлы результатов. При 1000 Гц сохраняется каждый отсчёт.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="839"/>
        <source>Safety</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="856"/>
        <source>Maximum stator temperature:</source>
        <translation>Максимальная температура статора:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="875"/>
        <location filename="../ui/preferences_dialog.ui" line="904"/>
        <source> °C</source>
        <translation> °C</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="878"/>
        <source>A running test is aborted when the motor temperature exceeds this value.</source>
        <translation>Идущая проверка прерывается, если температура двигателя превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="885"/>
        <source>Maximum MCU temperature:</source>
        <translation>Максимальная температура MCU:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="907"/>
        <source>A running test is aborted when the controller temperature exceeds this value.</source>
        <translation>Идущая проверка прерывается, если температура контроллера превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="914"/>
        <source>Long test warning:</source>
        <translation>Предупреждение о долгой проверке:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="927"/>
        <source> min</source>
        <translation> мин</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="930"/>
        <source>Bandwidth asks for confirmation when its estimated duration exceeds this.</source>
        <translation>Проверка «Полоса пропускания» запрашивает подтверждение, если расчётная длительность превышает это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="937"/>
        <source>Stall maximum current:</source>
        <translation>Макс. ток стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="959"/>
        <source>The Stall stage of Performance raises the current up to this value, or to the actuator&apos;s max_i when that is lower.</source>
        <translation>На этапе «Стопор» проверки «Производительность» ток растёт до этого значения или до max_i привода, если он меньше.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="966"/>
        <source>Stall steps:</source>
        <translation>Ступеней стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="979"/>
        <source>The number of equal current steps of the Stall stage.</source>
        <translation>Число равных ступеней тока на этапе «Стопор».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="986"/>
        <source>Stall step duration:</source>
        <translation>Длительность ступени стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1008"/>
        <source>How long each current step of the Stall stage is held.</source>
        <translation>Сколько удерживается каждая ступень тока на этапе «Стопор».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1015"/>
        <source>Stall position tolerance:</source>
        <translation>Допуск положения при стопорении:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1034"/>
        <source> rad</source>
        <translation> рад</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1037"/>
        <source>The Stall stage is stopped when the shaft moves further than this from where the stage began: it is not locked. Backlash and the twist of the coupling must stay inside it.</source>
        <translation>Этап «Стопор» прерывается, если вал сместился от начального положения больше чем на это значение: значит, он не зафиксирован. Люфт и закручивание муфты должны укладываться в этот допуск.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1044"/>
        <source>Switch the actuator on and off with is_on</source>
        <translation>Включать и выключать привод через is_on</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1047"/>
        <source>When off, a test starts and ends with an all-zero MIT command instead of writing is_on, and the actuator must already be on.</source>
        <translation>Если выключено, тест начинается и заканчивается MIT-командой со всеми нулями вместо записи is_on, а привод должен быть уже включён.</translation>
    </message>
    <message>
        <source>Stall velocity tolerance:</source>
        <translation type="vanished">Допуск скорости при стопорении:</translation>
    </message>
    <message>
        <source>The Stall stage is stopped when the shaft turns faster than this: it is not locked.</source>
        <translation type="vanished">Этап Stall прерывается, если вал вращается быстрее: значит, он не зафиксирован.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="256"/>
        <source>Not selected</source>
        <translation>Не выбран</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="264"/>
        <source>%1 (down)</source>
        <translation>%1 (выключен)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="273"/>
        <source>%1 (not found)</source>
        <translation>%1 (не найден)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="275"/>
        <source>This interface is not present in the system right now.</source>
        <translation>Сейчас этого интерфейса нет в системе.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="286"/>
        <source>Select the recent_tests folder</source>
        <translation>Выберите папку recent_tests</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="294"/>
        <source>System</source>
        <translation>Системный</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="296"/>
        <source>Disconnect to change.</source>
        <translation>Отключитесь, чтобы изменить.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="314"/>
        <source>No CAN interface has been used yet.</source>
        <translation>CAN-интерфейс ещё не использовался.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="316"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>Последнее подключение: %1, Node ID %2.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="319"/>
        <source>Last used: %1.</source>
        <translation>Последнее подключение: %1.</translation>
    </message>
</context>
<context>
    <name>RegisterTestSession</name>
    <message>
        <location filename="../control/register_test_session.cpp" line="146"/>
        <source>Reading the actuator registers...</source>
        <translation>Чтение регистров привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="195"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="224"/>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation>После перезапуска привод не сохранил записанные значения: %1.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="249"/>
        <source>Writing %1...</source>
        <translation>Запись %1...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="265"/>
        <location filename="../control/register_test_session.cpp" line="377"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="287"/>
        <source>Waiting for the actuator...</source>
        <translation>Ожидание привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="311"/>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод перестал отвечать после записи регистров; ожидание перезапуска...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="325"/>
        <source>The actuator is back; checking the registers...</source>
        <translation>Привод снова на связи; проверка регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="334"/>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation>Привод не вернулся на связь в течение %1 с после записи регистров.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="367"/>
        <source>Cooling down: stator %1 → %2 °C</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="440"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="458"/>
        <source>Restoring the registers...</source>
        <translation>Восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="483"/>
        <source>Restoring the registers again...</source>
        <translation>Повторное восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="497"/>
        <source>%1

Values before the test: %2.</source>
        <translation>%1

Значения до проверки: %2.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="544"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="547"/>
        <source>The original registers were sent but not confirmed.</source>
        <translation>Исходные значения регистров отправлены, но привод не подтвердил запись.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="573"/>
        <source>Could not write the registers: %1</source>
        <translation>Не удалось записать регистры: %1</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="599"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="633"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
    </message>
</context>
<context>
    <name>RestoreLabel</name>
    <message>
        <location filename="../ui/restore_label.cpp" line="21"/>
        <source>Restore the value this field had when the actuator was selected</source>
        <translation>Вернуть значение, которое было при выборе привода</translation>
    </message>
</context>
<context>
    <name>ResultPlotController</name>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="720"/>
        <source>The plot is not initialised.</source>
        <translation>График не инициализирован.</translation>
    </message>
    <message>
        <source>The plot could not be rendered.</source>
        <translation type="vanished">Не удалось отрисовать график.</translation>
    </message>
    <message>
        <source>Could not write %1.</source>
        <translation type="vanished">Не удалось записать %1.</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="768"/>
        <source>There is nothing to save.</source>
        <translation>Сохранять нечего.</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="775"/>
        <location filename="../ui/result_plot_controller.cpp" line="840"/>
        <location filename="../ui/result_plot_controller.cpp" line="1139"/>
        <location filename="../ui/result_plot_controller.cpp" line="1155"/>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>ResultsCardController</name>
    <message>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation type="vanished">Файл %1 записан в формате, неизвестном этой версии программы (schema_version %2, ожидается %3). Показаны значения, которые удалось прочитать; часть из них может отсутствовать.</translation>
    </message>
    <message>
        <source>missing</source>
        <translation type="vanished">отсутствует</translation>
    </message>
    <message>
        <source>This test has no %1.</source>
        <translation type="vanished">В этой проверке нет файла %1.</translation>
    </message>
    <message>
        <source>%1 could not be read.</source>
        <translation type="vanished">Не удалось прочитать %1.</translation>
    </message>
    <message>
        <source>Trajectory Response</source>
        <translation type="vanished">Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="137"/>
        <source>(interrupted)</source>
        <translation>(прервана)</translation>
    </message>
    <message>
        <source>Transient Response</source>
        <translation type="vanished">Переходный процесс</translation>
    </message>
    <message>
        <source>Position</source>
        <translation type="vanished">Положение</translation>
    </message>
    <message>
        <source>Velocity</source>
        <translation type="vanished">Скорость</translation>
    </message>
    <message>
        <source>Torque</source>
        <translation type="vanished">Момент</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="vanished">Температура</translation>
    </message>
    <message>
        <source>Bus Voltage</source>
        <translation type="vanished">Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="272"/>
        <source>Loading...</source>
        <translation>Загрузка...</translation>
    </message>
    <message>
        <source>Position, %1</source>
        <translation type="vanished">Положение, %1</translation>
    </message>
    <message>
        <source>Velocity, %1</source>
        <translation type="vanished">Скорость, %1</translation>
    </message>
    <message>
        <source>Torque, N%1m</source>
        <translation type="vanished">Момент, Н%1м</translation>
    </message>
    <message>
        <source>Motor temperature</source>
        <translation type="vanished">Температура двигателя</translation>
    </message>
    <message>
        <source>Temperature, %1C</source>
        <translation type="vanished">Температура, %1C</translation>
    </message>
    <message>
        <source>Bus voltage</source>
        <translation type="vanished">Напряжение шины</translation>
    </message>
    <message>
        <source>Bus voltage, V</source>
        <translation type="vanished">Напряжение шины, В</translation>
    </message>
    <message>
        <source>t, s</source>
        <translation type="vanished">t, с</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation type="vanished">Задание</translation>
    </message>
    <message>
        <source>Torque (DYN-200)</source>
        <translation type="vanished">Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="263"/>
        <source>This test has nothing to plot.</source>
        <translation>У этой проверки нет графиков.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="294"/>
        <source>This test has no %1 data.</source>
        <translation>В этой проверке нет данных: %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="295"/>
        <source>This test has no data for %1.</source>
        <translation>В этой проверке нет данных для графика %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="394"/>
        <source>The recording of this test is not loaded.</source>
        <translation>Запись этой проверки не загружена.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="403"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="425"/>
        <source>%1 could not be read: %2</source>
        <translation>Не удалось прочитать %1: %2</translation>
    </message>
</context>
<context>
    <name>SafetyMonitor</name>
    <message>
        <location filename="../control/safety_monitor.cpp" line="23"/>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation>Температура (%1) %2 °C превысила предел %3 °C, заданный в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="69"/>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before starting.</source>
        <translation>Привод сообщает об аварии (is_fault = 1). Сбросьте аварию перед запуском.</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="73"/>
        <location filename="../control/safety_monitor.cpp" line="94"/>
        <source>Stator</source>
        <translation>статор</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="75"/>
        <location filename="../control/safety_monitor.cpp" line="98"/>
        <source>Microcontroller</source>
        <translation>микроконтроллер</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="88"/>
        <source>The actuator reports a fault (is_fault = 1).</source>
        <translation>Привод сообщает об аварии (is_fault = 1).</translation>
    </message>
</context>
<context>
    <name>SaveFileDialog</name>
    <message>
        <location filename="../savefiledialog.ui" line="14"/>
        <location filename="../savefiledialog.cpp" line="156"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="147"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="22"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="148"/>
        <source>Browse</source>
        <translation>Обзор</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="33"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="149"/>
        <source>Light</source>
        <translation>Светлая</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="38"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="150"/>
        <source>Dark</source>
        <translation>Тёмная</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="47"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="152"/>
        <source>PNG</source>
        <translation>PNG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="52"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="153"/>
        <source>JPG</source>
        <translation>JPG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="57"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="154"/>
        <source>SVG</source>
        <translation>SVG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="62"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="155"/>
        <source>CSV</source>
        <translation>CSV</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="71"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="157"/>
        <source>Current Plot</source>
        <translation>Текущий график</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="76"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="158"/>
        <source>All Plots</source>
        <translation>Все графики</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="84"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="160"/>
        <source>Theme</source>
        <translation>Тема</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="91"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="161"/>
        <source>Saving Data</source>
        <translation>Что сохранять</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="98"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="162"/>
        <source>Save as</source>
        <translation>Формат</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="105"/>
        <location filename="../savefiledialog.cpp" line="130"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="163"/>
        <source>Address</source>
        <translation>Путь</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="112"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="164"/>
        <source>DPI</source>
        <translation>DPI</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="120"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="165"/>
        <source>72</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="125"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="166"/>
        <source>96</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="130"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="167"/>
        <source>150</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="135"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="168"/>
        <source>300</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="140"/>
        <location filename="../build/Desktop-Debug/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="169"/>
        <source>600</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="56"/>
        <source>This build was compiled without the Qt SVG module.</source>
        <translation>Эта сборка скомпилирована без модуля Qt SVG.</translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="130"/>
        <source>Folder</source>
        <translation>Папка</translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="142"/>
        <source>Select Folder</source>
        <translation>Выбор папки</translation>
    </message>
    <message>
        <location filename="../savefiledialog.cpp" line="157"/>
        <source>%1 files (*.%2)</source>
        <translation>Файлы %1 (*.%2)</translation>
    </message>
</context>
<context>
    <name>SignalPreview</name>
    <message>
        <location filename="../ui/signal_preview.cpp" line="46"/>
        <location filename="../ui/signal_preview.cpp" line="83"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="112"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="114"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="116"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="123"/>
        <source>f, Hz</source>
        <translation>f, Гц</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="128"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
</context>
<context>
    <name>TorqueDevSession</name>
    <message>
        <location filename="../control/torque_deviation_session.cpp" line="44"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation type="unfinished">Датчик момента перестал передавать данные, а без него проверка невозможна.</translation>
    </message>
</context>
<context>
    <name>TrajRespSession</name>
    <message>
        <source>Reading the actuator registers...</source>
        <translation type="vanished">Чтение регистров привода...</translation>
    </message>
    <message>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation type="vanished">Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation type="vanished">После перезапуска привод не сохранил записанные значения: %1.</translation>
    </message>
    <message>
        <source>Writing %1...</source>
        <translation type="vanished">Запись %1...</translation>
    </message>
    <message>
        <source>Enabling the actuator...</source>
        <translation type="vanished">Включение привода...</translation>
    </message>
    <message>
        <source>Waiting for the actuator...</source>
        <translation type="vanished">Ожидание привода...</translation>
    </message>
    <message>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation type="vanished">Привод перестал отвечать после записи регистров; ожидание перезапуска...</translation>
    </message>
    <message>
        <source>The actuator is back; checking the registers...</source>
        <translation type="vanished">Привод снова на связи; проверка регистров...</translation>
    </message>
    <message>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation type="vanished">Привод не вернулся на связь в течение %1 с после записи регистров.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="85"/>
        <source>The torque sensor stopped sending during the test, so torque_dyno has gaps.</source>
        <translation>Датчик момента перестал присылать показания во время проверки, поэтому в torque_dyno есть пропуски.</translation>
    </message>
    <message>
        <source>Releasing the actuator...</source>
        <translation type="vanished">Снятие задания с привода...</translation>
    </message>
    <message>
        <source>Restoring the registers...</source>
        <translation type="vanished">Восстановление регистров...</translation>
    </message>
    <message>
        <source>Restoring the registers again...</source>
        <translation type="vanished">Повторное восстановление регистров...</translation>
    </message>
    <message>
        <source>%1

Values before the test: %2.</source>
        <translation type="vanished">%1

Значения до проверки: %2.</translation>
    </message>
    <message>
        <source>The connection to the actuator was closed.</source>
        <translation type="vanished">Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <source>The original registers were sent but not confirmed.</source>
        <translation type="vanished">Исходные значения регистров отправлены, но привод не подтвердил запись.</translation>
    </message>
    <message>
        <source>Could not write the registers: %1</source>
        <translation type="vanished">Не удалось записать регистры: %1</translation>
    </message>
    <message>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation type="vanished">Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation type="vanished">Не удалось выключить привод (is_on): %1</translation>
    </message>
</context>
<context>
    <name>TransientLoader</name>
    <message>
        <location filename="../ui/transient_loader.cpp" line="29"/>
        <source>This test has no %1.</source>
        <translation>В этой проверке нет файла %1.</translation>
    </message>
    <message>
        <location filename="../ui/transient_loader.cpp" line="33"/>
        <source>%1 could not be read.</source>
        <translation>Не удалось прочитать %1.</translation>
    </message>
</context>
<context>
    <name>bandwidth_view</name>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="97"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="106"/>
        <source>Bandwidth Map</source>
        <translation>Карта полосы пропускания</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="118"/>
        <source>Bode Kp %1 Kd %2</source>
        <translation>АФЧХ Kp %1 Kd %2</translation>
    </message>
    <message>
        <location filename="../ui/bandwidth_view.cpp" line="148"/>
        <source>Bandwidth, Hz</source>
        <translation>Полоса пропускания, Гц</translation>
    </message>
</context>
<context>
    <name>freq_resp_view</name>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="49"/>
        <source>Frequency Response</source>
        <translation>АФЧХ</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="71"/>
        <source>Bode</source>
        <translation>АФЧХ</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="92"/>
        <source>Sin %1 Hz</source>
        <translation>Синус %1 Гц</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="133"/>
        <source>f, Hz</source>
        <translation>f, Гц</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="134"/>
        <location filename="../ui/freq_resp_view.cpp" line="157"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="135"/>
        <source>Phase, %1</source>
        <translation>Фазовый сдвиг, %1</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="178"/>
        <source>Phase</source>
        <translation>Фазовый сдвиг</translation>
    </message>
</context>
<context>
    <name>get_kt_view</name>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="37"/>
        <source>CW</source>
        <translation>по часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="42"/>
        <source>CCW</source>
        <translation>против часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="47"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="104"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="145"/>
        <source>Torque vs Current</source>
        <translation>Момент от тока</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="143"/>
        <source>k_t vs Current</source>
        <translation>k_t от тока</translation>
    </message>
    <message>
        <source>Torque Deviation</source>
        <translation type="vanished">Отклонение момента</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="164"/>
        <source>Step %1 (%2 A)</source>
        <translation>Шаг %1 (%2 А)</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="199"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="256"/>
        <source>k_t %1 I</source>
        <translation>k_t %1 I</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="274"/>
        <source>k_t, N%1m/A</source>
        <translation>k_t, Н%1м/А</translation>
    </message>
    <message>
        <source>Step</source>
        <translation type="obsolete">Шаг</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="338"/>
        <source>Current set-point, A</source>
        <translation>Задание тока, А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="345"/>
        <source>Command</source>
        <translation>Команда</translation>
    </message>
</context>
<context>
    <name>metric_names</name>
    <message>
        <location filename="../ui/metric_names.cpp" line="24"/>
        <source>Actuator model</source>
        <translation>Модель привода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="25"/>
        <source>Firmware version</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="26"/>
        <source>Node ID</source>
        <translation>ID узла</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="27"/>
        <source>Gear ratio</source>
        <translation>Передаточное отношение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="28"/>
        <source>Torque constant before the test</source>
        <translation>Моментная постоянная до проверки</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="30"/>
        <source>Angle direction</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="32"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="33"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="34"/>
        <source>First frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="35"/>
        <source>Last frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="36"/>
        <source>Frequency step</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="37"/>
        <source>First current</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="38"/>
        <source>Last current</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="39"/>
        <source>Current step</source>
        <translation>Шаг тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="40"/>
        <source>First torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="41"/>
        <source>Last torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="42"/>
        <source>Torque step</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="43"/>
        <source>First brake current</source>
        <translation>Начальный ток тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="45"/>
        <source>Last brake current</source>
        <translation>Конечный ток тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="47"/>
        <source>Brake current step</source>
        <translation>Шаг тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="49"/>
        <source>Reference velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="51"/>
        <source>No-load stage</source>
        <translation>Этап холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="52"/>
        <source>Loaded stage</source>
        <translation>Этап под нагрузкой</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="53"/>
        <source>Stall stage</source>
        <translation>Этап стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="54"/>
        <source>Brake current offset</source>
        <translation>Смещение тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="56"/>
        <source>Brake current divisor</source>
        <translation>Делитель тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="58"/>
        <source>Stall max current</source>
        <translation>Макс. ток стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="60"/>
        <source>Stall steps</source>
        <translation>Шагов стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="61"/>
        <source>Stall hold time</source>
        <translation>Время удержания при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="63"/>
        <source>Stall position tolerance</source>
        <translation>Допуск положения при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="66"/>
        <source>Stall velocity tolerance</source>
        <translation>Допуск скорости при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="67"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="68"/>
        <source>Reference value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="69"/>
        <source>Trajectory form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="70"/>
        <location filename="../ui/metric_names.cpp" line="71"/>
        <source>Kp</source>
        <translation>Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="72"/>
        <location filename="../ui/metric_names.cpp" line="79"/>
        <source>Kd</source>
        <translation>Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="73"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="74"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="75"/>
        <source>Kp step</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="76"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="77"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="78"/>
        <source>Kd step</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="80"/>
        <source>Current loop Kp</source>
        <translation>Kp контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="81"/>
        <source>Current loop Kd</source>
        <translation>Kd контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="82"/>
        <source>Current loop Ki</source>
        <translation>Ki контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="83"/>
        <location filename="../ui/metric_names.cpp" line="88"/>
        <source>Torque constant</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="84"/>
        <location filename="../ui/metric_names.cpp" line="92"/>
        <source>Torque constant (CW)</source>
        <translation>Моментная постоянная (по часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="86"/>
        <location filename="../ui/metric_names.cpp" line="94"/>
        <source>Torque constant (CCW)</source>
        <translation>Моментная постоянная (против часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="91"/>
        <source>Torque constant max relative error</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="96"/>
        <source>Torque constant (mean)</source>
        <translation>Моментная постоянная (среднее)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="98"/>
        <source>Torque constant (step)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="100"/>
        <source>Max deviation (CW)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="102"/>
        <source>Max deviation (CCW)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="104"/>
        <source>Max relative deviation (CW)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="107"/>
        <source>Max relative deviation (CCW)</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="108"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="109"/>
        <source>Resonant peak</source>
        <translation>Резонансный пик</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="110"/>
        <source>Resonant frequency</source>
        <translation>Резонансная частота</translation>
    </message>
    <message>
        <source>Phase margin</source>
        <translation type="vanished">Запас по фазе</translation>
    </message>
    <message>
        <source>Frequency at -90°</source>
        <translation type="vanished">Частота при -90°</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="112"/>
        <source>Best Kp</source>
        <translation>Лучший Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="113"/>
        <source>Best Kd</source>
        <translation>Лучший Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="114"/>
        <source>Best bandwidth</source>
        <translation>Наибольшая полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="115"/>
        <source>Overshoot</source>
        <translation>Перерегулирование</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="116"/>
        <source>Rise time</source>
        <translation>Время нарастания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="117"/>
        <source>Settling time</source>
        <translation>Время регулирования</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="118"/>
        <source>Steady-state value</source>
        <translation>Установившееся значение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="120"/>
        <source>Steady-state error</source>
        <translation>Установившаяся ошибка</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="122"/>
        <source>Peak</source>
        <translation>Максимум</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="123"/>
        <source>Peak time</source>
        <translation>Время достижения максимума</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="124"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="125"/>
        <source>Phase lag</source>
        <translation>Фазовый сдвиг</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="126"/>
        <source>Time lag</source>
        <translation>Запаздывание</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="128"/>
        <source>Velocity error</source>
        <translation>Ошибка по скорости</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="130"/>
        <location filename="../ui/metric_names.cpp" line="132"/>
        <source>No-load speed</source>
        <translation>Скорость холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="134"/>
        <source>No-load current</source>
        <translation>Ток холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="135"/>
        <source>Rated speed</source>
        <translation>Номинальная скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="136"/>
        <source>Rated torque</source>
        <translation>Номинальный момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="137"/>
        <source>Rated current</source>
        <translation>Номинальный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="138"/>
        <source>Rated power</source>
        <translation>Номинальная мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="139"/>
        <source>Max efficiency</source>
        <translation>Максимальный КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="140"/>
        <source>Torque at max efficiency</source>
        <translation>Момент при макс. КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="142"/>
        <source>Torque at max power</source>
        <translation>Момент при макс. мощности</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="144"/>
        <source>Max tested torque</source>
        <translation>Макс. испытанный момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="146"/>
        <source>Max tested current</source>
        <translation>Макс. испытанный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="148"/>
        <location filename="../ui/metric_names.cpp" line="150"/>
        <source>Max mechanical power</source>
        <translation>Максимальная механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="151"/>
        <source>Stall torque</source>
        <translation>Момент стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="152"/>
        <source>Stall current</source>
        <translation>Ток стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="153"/>
        <source>Efficiency</source>
        <translation>КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="154"/>
        <source>Heat losses</source>
        <translation>Тепловые потери</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="155"/>
        <source>Mechanical power</source>
        <translation>Механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="156"/>
        <source>Electric power</source>
        <translation>Электрическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="157"/>
        <location filename="../ui/metric_names.cpp" line="325"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="158"/>
        <location filename="../ui/metric_names.cpp" line="323"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="159"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="160"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="161"/>
        <source>Interrupted</source>
        <translation>Прервана</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="319"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="321"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="343"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="345"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="347"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
</context>
<context>
    <name>performance_view</name>
    <message>
        <location filename="../ui/performance_view.cpp" line="65"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="92"/>
        <source>Performance Curves</source>
        <translation>Рабочие характеристики</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="113"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="120"/>
        <source>Brake %1 A</source>
        <translation>Тормоз %1 А</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="127"/>
        <source>Stall</source>
        <translation>Стопор</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="156"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="171"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="172"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="177"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="178"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="181"/>
        <source>Mechanical power</source>
        <translation>Механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="182"/>
        <source>Mechanical power, W</source>
        <translation>Механическая мощность, Вт</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="185"/>
        <source>Efficiency</source>
        <translation>КПД</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="186"/>
        <source>Efficiency, %</source>
        <translation>КПД, %</translation>
    </message>
</context>
<context>
    <name>plot_export</name>
    <message>
        <location filename="../ui/plot_export.cpp" line="62"/>
        <source>The plot is not initialised.</source>
        <translation>График не инициализирован.</translation>
    </message>
    <message>
        <location filename="../ui/plot_export.cpp" line="67"/>
        <source>This build cannot write SVG: the Qt SVG module was not available when it was compiled. Choose PNG or JPG instead.</source>
        <translation>Эта сборка не умеет сохранять SVG: при компиляции не был доступен модуль Qt SVG. Выберите PNG или JPG.</translation>
    </message>
    <message>
        <location filename="../ui/plot_export.cpp" line="98"/>
        <source>Could not write %1.</source>
        <translation>Не удалось записать %1.</translation>
    </message>
</context>
<context>
    <name>storage</name>
    <message>
        <location filename="../storage/test_storage.cpp" line="25"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_storage.cpp" line="31"/>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../storage/csv_reader.cpp" line="50"/>
        <location filename="../storage/test_index.cpp" line="179"/>
        <location filename="../storage/test_params.cpp" line="90"/>
        <source>Could not read %1: %2</source>
        <translation>Не удалось прочитать %1: %2</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="156"/>
        <source>&quot;%1&quot; cannot be used as a test name.</source>
        <translation>«%1» нельзя использовать как имя проверки.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="171"/>
        <source>A test folder named %1 already exists.</source>
        <translation>Папка проверки %1 уже существует.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="187"/>
        <source>Could not rename the folder %1.</source>
        <translation>Не удалось переименовать папку %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="206"/>
        <source>Could not update test_name in %1.</source>
        <translation>Не удалось обновить test_name в %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="224"/>
        <source>Could not delete %1 completely.</source>
        <translation>Не удалось полностью удалить %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_params.cpp" line="102"/>
        <location filename="../storage/test_params.cpp" line="134"/>
        <source>%1 is not valid YAML: %2</source>
        <translation>%1 не является корректным YAML: %2</translation>
    </message>
    <message>
        <location filename="../storage/test_params.cpp" line="109"/>
        <source>%1 holds no test parameters.</source>
        <translation>В %1 нет параметров проверки.</translation>
    </message>
</context>
<context>
    <name>storage::CsvWriter</name>
    <message>
        <source>Could not write %1: %2</source>
        <translation type="obsolete">Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>torque_deviation_view</name>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="50"/>
        <location filename="../ui/torque_deviation_view.cpp" line="67"/>
        <source>Torque Deviation</source>
        <translation type="unfinished">Отклонение момента</translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="89"/>
        <source>Step %1 %2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="122"/>
        <source>Commanded torque, %1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="125"/>
        <source>Real torque, %1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="139"/>
        <source>Command</source>
        <translation type="unfinished">Команда</translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="154"/>
        <source>CW</source>
        <translation type="unfinished">по часовой</translation>
    </message>
    <message>
        <location filename="../ui/torque_deviation_view.cpp" line="155"/>
        <source>CCW</source>
        <translation type="unfinished">против часовой</translation>
    </message>
</context>
<context>
    <name>traj_resp_view</name>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="61"/>
        <location filename="../ui/traj_resp_view.cpp" line="327"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="63"/>
        <location filename="../ui/traj_resp_view.cpp" line="337"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="65"/>
        <location filename="../ui/traj_resp_view.cpp" line="347"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <source>Current</source>
        <translation type="vanished">Ток</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="67"/>
        <source>Bus Current</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="69"/>
        <source>Temperature</source>
        <translation>Температура</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="71"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="101"/>
        <source>Transient Response</source>
        <translation>Переходный процесс</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="153"/>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation>Файл %1 записан в формате, неизвестном этой версии программы (schema_version %2, ожидается %3). Показаны значения, которые удалось прочитать; часть из них может отсутствовать.</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="161"/>
        <source>missing</source>
        <translation>отсутствует</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="258"/>
        <source>Yes</source>
        <translation>Да</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="260"/>
        <source>No</source>
        <translation>Нет</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="311"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="329"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="339"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="349"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="353"/>
        <source>Bus current</source>
        <translation type="unfinished">Ток шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="355"/>
        <source>Bus current, A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Current, A</source>
        <translation type="vanished">Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="359"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="361"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="366"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="368"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="397"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="408"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="426"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="463"/>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation>Сравнивать можно только проверки с той же формой сигнала (%1).</translation>
    </message>
</context>
<context>
    <name>units</name>
    <message>
        <location filename="../core/units.h" line="38"/>
        <source>deg</source>
        <translation>град</translation>
    </message>
    <message>
        <location filename="../core/units.h" line="39"/>
        <source>rad</source>
        <translation>рад</translation>
    </message>
    <message>
        <location filename="../core/units.h" line="44"/>
        <source>deg/s</source>
        <translation>град/с</translation>
    </message>
    <message>
        <location filename="../core/units.h" line="45"/>
        <source>rad/s</source>
        <translation>рад/с</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="284"/>
        <location filename="../ui/spinbox_setup.cpp" line="78"/>
        <source>N%1m</source>
        <translation>Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="286"/>
        <source>N%1m/A</source>
        <translation>Н%1м/А</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="288"/>
        <source>A</source>
        <translation>А</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="290"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="292"/>
        <source>W</source>
        <translation>Вт</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="294"/>
        <source>s</source>
        <translation>с</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="296"/>
        <source>Hz</source>
        <translation>Гц</translation>
    </message>
</context>
</TS>
