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
        <location filename="../transport/bench_link.cpp" line="261"/>
        <source>The testbench board (node %1) reports health %2.</source>
        <translation>Плата стенда (узел %1) сообщает состояние %2.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="274"/>
        <source>The testbench board is not connected.</source>
        <translation>Плата стенда не подключена.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="277"/>
        <source>No heartbeat from the testbench board (node %1) on %2.</source>
        <translation>Нет heartbeat от платы стенда (узел %1) на %2.</translation>
    </message>
    <message>
        <location filename="../transport/bench_link.cpp" line="282"/>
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
        <location filename="../ui/compare_controller.cpp" line="576"/>
        <source>%1 — %2</source>
        <translation>%1 — %2</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="583"/>
        <source>%1 — reference</source>
        <translation>%1 — задание</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="586"/>
        <source>%1 — DYN-200</source>
        <translation>%1 — DYN-200</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="597"/>
        <source>%1 has no %2 data.</source>
        <translation>В проверке %1 нет данных: %2.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="598"/>
        <source>%1 has no data for %2.</source>
        <translation>В проверке %1 нет данных для графика %2.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="609"/>
        <source>Loading...</source>
        <translation>Загрузка...</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="724"/>
        <source>The recordings of these tests are not loaded.</source>
        <translation>Записи этих проверок не загружены.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="733"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="764"/>
        <source>%1 could not be read.</source>
        <translation>Не удалось прочитать %1.</translation>
    </message>
</context>
<context>
    <name>ConfigManager</name>
    <message>
        <location filename="../ui/config_manager.cpp" line="392"/>
        <location filename="../ui/config_manager.cpp" line="533"/>
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="545"/>
        <source>Settings loaded.</source>
        <translation>Настройки загружены.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="547"/>
        <source>No settings file found; defaults are in use.</source>
        <translation>Файл настроек не найден, используются значения по умолчанию.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="550"/>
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
        <location filename="../transport/drive_link.cpp" line="219"/>
        <source>The node stopped answering.</source>
        <translation>Узел перестал отвечать.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="229"/>
        <source>The actuator did not answer register &apos;%1&apos; in time.</source>
        <translation>Привод не ответил вовремя на запрос регистра «%1».</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="315"/>
        <source>Could not send the request.</source>
        <translation>Не удалось отправить запрос.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="354"/>
        <source>The answer for register &apos;%1&apos; is of the wrong type and was ignored.</source>
        <translation>Ответ для регистра «%1» имеет неверный тип и был отброшен.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="364"/>
        <source>The actuator did not accept the value.</source>
        <translation>Привод не принял значение.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="365"/>
        <source>Register &apos;%1&apos; is read-only.</source>
        <translation>Регистр «%1» доступен только для чтения.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="372"/>
        <source>The actuator kept &apos;%1&apos; at %2.</source>
        <translation>Привод оставил &apos;%1&apos; равным %2.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="383"/>
        <source>Register &apos;%1&apos; is not available on this actuator.</source>
        <translation>Регистр «%1» недоступен на этом приводе.</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="433"/>
        <source>These registers were not written: %1</source>
        <translation>Эти регистры не записаны: %1</translation>
    </message>
    <message>
        <source>These registers were rejected by the actuator: %1</source>
        <translation type="vanished">Привод отклонил запись регистров: %1</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="515"/>
        <source>These values were not sent because they do not fit the register: %1</source>
        <translation>Эти значения не отправлены, так как не подходят регистру: %1</translation>
    </message>
</context>
<context>
    <name>FreqRespSession</name>
    <message>
        <location filename="../control/freq_response_session.cpp" line="85"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="191"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="257"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="278"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="290"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
    </message>
</context>
<context>
    <name>GetKtSession</name>
    <message>
        <location filename="../control/get_kt_session.cpp" line="41"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>Датчик момента перестал передавать данные, а без него проверка невозможна.</translation>
    </message>
</context>
<context>
    <name>LivePlotController</name>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="143"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="170"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="172"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="174"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="176"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="178"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="180"/>
        <source>Bus current</source>
        <translation>Ток шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="182"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="184"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="195"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="206"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="208"/>
        <location filename="../ui/live_plot_controller.cpp" line="214"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="212"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="217"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="219"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="221"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="694"/>
        <location filename="../ui/live_plot_controller.cpp" line="710"/>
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
        <location filename="../ui/live_plot_controller.cpp" line="717"/>
        <location filename="../ui/live_plot_controller.cpp" line="760"/>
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
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5336"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5338"/>
        <source>VBDrive Analyzer</source>
        <translation>VBDrive Analyzer</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="61"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5339"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="78"/>
        <location filename="../mainwindow.ui" line="7209"/>
        <location filename="../mainwindow.cpp" line="5249"/>
        <location filename="../mainwindow.cpp" line="6182"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5340"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5736"/>
        <source>Connect</source>
        <translation>Подключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="99"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5341"/>
        <source>Node ID:</source>
        <translation>ID узла:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="292"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5348"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Select test</source>
        <translation type="vanished">Выберите проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3394"/>
        <location filename="../mainwindow.cpp" line="369"/>
        <location filename="../mainwindow.cpp" line="710"/>
        <location filename="../mainwindow.cpp" line="1156"/>
        <location filename="../mainwindow.cpp" line="1579"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5526"/>
        <source>Live Test</source>
        <translation>Ручной режим</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="352"/>
        <location filename="../mainwindow.ui" line="4522"/>
        <location filename="../mainwindow.cpp" line="371"/>
        <location filename="../mainwindow.cpp" line="3297"/>
        <location filename="../mainwindow.cpp" line="3304"/>
        <location filename="../mainwindow.cpp" line="3435"/>
        <location filename="../mainwindow.cpp" line="3452"/>
        <location filename="../mainwindow.cpp" line="3458"/>
        <location filename="../mainwindow.cpp" line="3506"/>
        <location filename="../mainwindow.cpp" line="6403"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5354"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5593"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="357"/>
        <location filename="../mainwindow.ui" line="5218"/>
        <location filename="../mainwindow.cpp" line="373"/>
        <location filename="../mainwindow.cpp" line="3736"/>
        <location filename="../mainwindow.cpp" line="3743"/>
        <location filename="../mainwindow.cpp" line="3843"/>
        <location filename="../mainwindow.cpp" line="4003"/>
        <location filename="../mainwindow.cpp" line="4020"/>
        <location filename="../mainwindow.cpp" line="4026"/>
        <location filename="../mainwindow.cpp" line="4123"/>
        <location filename="../mainwindow.cpp" line="6412"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5355"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5633"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="362"/>
        <location filename="../mainwindow.ui" line="5984"/>
        <location filename="../mainwindow.cpp" line="375"/>
        <location filename="../mainwindow.cpp" line="2889"/>
        <location filename="../mainwindow.cpp" line="2904"/>
        <location filename="../mainwindow.cpp" line="3019"/>
        <location filename="../mainwindow.cpp" line="3036"/>
        <location filename="../mainwindow.cpp" line="3106"/>
        <location filename="../mainwindow.cpp" line="6394"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5356"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5679"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="367"/>
        <location filename="../mainwindow.ui" line="923"/>
        <location filename="../mainwindow.ui" line="1597"/>
        <location filename="../mainwindow.cpp" line="377"/>
        <location filename="../mainwindow.cpp" line="2449"/>
        <location filename="../mainwindow.cpp" line="2464"/>
        <location filename="../mainwindow.cpp" line="2557"/>
        <location filename="../mainwindow.cpp" line="2573"/>
        <location filename="../mainwindow.cpp" line="2629"/>
        <location filename="../mainwindow.cpp" line="6385"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5395"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5425"/>
        <source>Frequency Response</source>
        <translation>АФЧХ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="372"/>
        <location filename="../mainwindow.ui" line="2463"/>
        <location filename="../mainwindow.cpp" line="379"/>
        <location filename="../mainwindow.cpp" line="1944"/>
        <location filename="../mainwindow.cpp" line="1957"/>
        <location filename="../mainwindow.cpp" line="1961"/>
        <location filename="../mainwindow.cpp" line="2165"/>
        <location filename="../mainwindow.cpp" line="2181"/>
        <location filename="../mainwindow.cpp" line="2188"/>
        <location filename="../mainwindow.cpp" line="2194"/>
        <location filename="../mainwindow.cpp" line="2245"/>
        <location filename="../mainwindow.cpp" line="6376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5358"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5473"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="322"/>
        <location filename="../mainwindow.ui" line="1581"/>
        <location filename="../mainwindow.ui" line="2447"/>
        <location filename="../mainwindow.ui" line="3378"/>
        <location filename="../mainwindow.ui" line="4506"/>
        <location filename="../mainwindow.ui" line="5202"/>
        <location filename="../mainwindow.ui" line="5968"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5351"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5424"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5472"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5525"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5592"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5632"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5678"/>
        <source>NEW TEST</source>
        <translation>НОВАЯ ПРОВЕРКА</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="341"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5353"/>
        <source>RECENT RESULTS</source>
        <translation>ПОСЛЕДНИЕ РЕЗУЛЬТАТЫ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="381"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5362"/>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="386"/>
        <location filename="../mainwindow.ui" line="520"/>
        <location filename="../mainwindow.ui" line="1018"/>
        <location filename="../mainwindow.ui" line="1187"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5361"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5371"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5400"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5406"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="540"/>
        <location filename="../mainwindow.ui" line="1044"/>
        <location filename="../mainwindow.ui" line="1207"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5372"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5401"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5407"/>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="438"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5365"/>
        <source>Step Response</source>
        <translation>Переходная характеристика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="121"/>
        <location filename="../mainwindow.ui" line="480"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5342"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5369"/>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="500"/>
        <location filename="../mainwindow.ui" line="1960"/>
        <location filename="../mainwindow.ui" line="2683"/>
        <location filename="../mainwindow.ui" line="4623"/>
        <location filename="../mainwindow.ui" line="5375"/>
        <location filename="../mainwindow.ui" line="6121"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5370"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5443"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5484"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5598"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5643"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5686"/>
        <source>Test Name</source>
        <translation>Имя проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="560"/>
        <location filename="../mainwindow.ui" line="1074"/>
        <location filename="../mainwindow.ui" line="1237"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5373"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5402"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5408"/>
        <source>Comment:</source>
        <translation>Комментарий:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="567"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5374"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="600"/>
        <location filename="../mainwindow.ui" line="1295"/>
        <location filename="../mainwindow.ui" line="1643"/>
        <location filename="../mainwindow.ui" line="2509"/>
        <location filename="../mainwindow.ui" line="4568"/>
        <location filename="../mainwindow.ui" line="5264"/>
        <location filename="../mainwindow.ui" line="6030"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5410"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5429"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5477"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5597"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5637"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5683"/>
        <source>Conditions</source>
        <translation>Условия</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2727"/>
        <location filename="../mainwindow.ui" line="3827"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5488"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5547"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2782"/>
        <location filename="../mainwindow.ui" line="3504"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5491"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5533"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="644"/>
        <location filename="../mainwindow.ui" line="1329"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5377"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5411"/>
        <source>Numerical Results</source>
        <translation>Численные результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="713"/>
        <location filename="../mainwindow.ui" line="1372"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5382"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5412"/>
        <source>Plot Type:</source>
        <translation>Тип графика:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="736"/>
        <location filename="../mainwindow.ui" line="1408"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5383"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5413"/>
        <source>Data:</source>
        <translation>Данные:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1785"/>
        <location filename="../mainwindow.ui" line="2374"/>
        <location filename="../mainwindow.ui" line="2871"/>
        <location filename="../mainwindow.ui" line="3305"/>
        <location filename="../mainwindow.ui" line="3589"/>
        <location filename="../mainwindow.ui" line="3932"/>
        <location filename="../mainwindow.ui" line="4306"/>
        <location filename="../mainwindow.ui" line="5124"/>
        <location filename="../mainwindow.ui" line="5895"/>
        <location filename="../mainwindow.ui" line="6403"/>
        <location filename="../mainwindow.ui" line="7018"/>
        <location filename="../mainwindow.cpp" line="212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5435"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5467"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5496"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5520"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5536"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5552"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5571"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5626"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5673"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5705"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5731"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1805"/>
        <location filename="../mainwindow.ui" line="2379"/>
        <location filename="../mainwindow.ui" line="2881"/>
        <location filename="../mainwindow.ui" line="3310"/>
        <location filename="../mainwindow.ui" line="3622"/>
        <location filename="../mainwindow.ui" line="3945"/>
        <location filename="../mainwindow.ui" line="4311"/>
        <location filename="../mainwindow.ui" line="5129"/>
        <location filename="../mainwindow.ui" line="5900"/>
        <location filename="../mainwindow.ui" line="6423"/>
        <location filename="../mainwindow.ui" line="7023"/>
        <location filename="../mainwindow.cpp" line="214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5437"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5468"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5497"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5521"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5538"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5553"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5572"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5627"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5674"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5707"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5732"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1815"/>
        <location filename="../mainwindow.ui" line="2384"/>
        <location filename="../mainwindow.ui" line="2891"/>
        <location filename="../mainwindow.ui" line="3315"/>
        <location filename="../mainwindow.ui" line="3655"/>
        <location filename="../mainwindow.ui" line="3955"/>
        <location filename="../mainwindow.ui" line="4316"/>
        <location filename="../mainwindow.ui" line="5134"/>
        <location filename="../mainwindow.ui" line="5905"/>
        <location filename="../mainwindow.ui" line="7028"/>
        <location filename="../mainwindow.cpp" line="216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5438"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5469"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5498"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5522"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5540"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5554"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5573"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5628"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5675"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5733"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">Температура</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="155"/>
        <location filename="../mainwindow.cpp" line="226"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5343"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="663"/>
        <location filename="../mainwindow.cpp" line="4666"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5378"/>
        <source>Run Again</source>
        <translation>Повторить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="670"/>
        <location filename="../mainwindow.cpp" line="4994"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5379"/>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="773"/>
        <location filename="../mainwindow.ui" line="1438"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5384"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5414"/>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="690"/>
        <location filename="../mainwindow.cpp" line="4898"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5380"/>
        <source>Write k_t</source>
        <translation>Записать k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="988"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5399"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1087"/>
        <location filename="../mainwindow.ui" line="1250"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5403"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5409"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1124"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5404"/>
        <source>VS</source>
        <translation>против</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1157"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5405"/>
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
        <location filename="../mainwindow.ui" line="1692"/>
        <location filename="../mainwindow.ui" line="1724"/>
        <location filename="../mainwindow.ui" line="1867"/>
        <location filename="../mainwindow.ui" line="2601"/>
        <location filename="../mainwindow.ui" line="3834"/>
        <location filename="../mainwindow.ui" line="6254"/>
        <location filename="../mainwindow.ui" line="6293"/>
        <location filename="../mainwindow.ui" line="6346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5430"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5431"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5441"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5480"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5548"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5694"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5697"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5702"/>
        <source> Hz</source>
        <translation> Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1762"/>
        <location filename="../mainwindow.ui" line="2690"/>
        <location filename="../mainwindow.ui" line="3794"/>
        <location filename="../mainwindow.ui" line="6333"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5432"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5485"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5545"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5701"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1769"/>
        <location filename="../mainwindow.ui" line="2676"/>
        <location filename="../mainwindow.ui" line="4643"/>
        <location filename="../mainwindow.ui" line="5349"/>
        <location filename="../mainwindow.ui" line="6241"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5433"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5483"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5600"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5641"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5693"/>
        <source>Comment</source>
        <translation>Комментарий</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1776"/>
        <location filename="../mainwindow.ui" line="2863"/>
        <location filename="../mainwindow.ui" line="6394"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5434"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5495"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5704"/>
        <source>Reference Value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1795"/>
        <location filename="../mainwindow.ui" line="6413"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5436"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5706"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1847"/>
        <location filename="../mainwindow.ui" line="2594"/>
        <location filename="../mainwindow.ui" line="3688"/>
        <location filename="../mainwindow.ui" line="3860"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5439"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5479"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5542"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5549"/>
        <source>Kp</source>
        <translation>Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1860"/>
        <location filename="../mainwindow.ui" line="2697"/>
        <location filename="../mainwindow.ui" line="3718"/>
        <location filename="../mainwindow.ui" line="3890"/>
        <location filename="../mainwindow.ui" line="5332"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5440"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5543"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5550"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5639"/>
        <source>Kd</source>
        <translation>Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1928"/>
        <location filename="../mainwindow.ui" line="2831"/>
        <location filename="../mainwindow.ui" line="3596"/>
        <location filename="../mainwindow.ui" line="3801"/>
        <location filename="../mainwindow.ui" line="6212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5442"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5494"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5537"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5546"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5691"/>
        <source> rad</source>
        <translation> рад</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2002"/>
        <location filename="../mainwindow.ui" line="6160"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5444"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5688"/>
        <source>First Frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2015"/>
        <location filename="../mainwindow.ui" line="3481"/>
        <location filename="../mainwindow.ui" line="4726"/>
        <location filename="../mainwindow.ui" line="5399"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5445"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5531"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5605"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5646"/>
        <source>Step</source>
        <translation>Шаг</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2028"/>
        <location filename="../mainwindow.ui" line="6128"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5446"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5687"/>
        <source>Last Frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2181"/>
        <location filename="../mainwindow.ui" line="3129"/>
        <location filename="../mainwindow.ui" line="4931"/>
        <location filename="../mainwindow.ui" line="5702"/>
        <location filename="../mainwindow.ui" line="6760"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5451"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5506"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5610"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5657"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5711"/>
        <source>Running Test...</source>
        <translation>Идёт проверка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2221"/>
        <location filename="../mainwindow.ui" line="6798"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5452"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5712"/>
        <source>Current Frequency:</source>
        <translation>Текущая частота:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2228"/>
        <location filename="../mainwindow.ui" line="4978"/>
        <location filename="../mainwindow.ui" line="5749"/>
        <location filename="../mainwindow.ui" line="6805"/>
        <location filename="../mainwindow.ui" line="6836"/>
        <location filename="../mainwindow.ui" line="6860"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5453"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5612"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5659"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5713"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5716"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5718"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2238"/>
        <location filename="../mainwindow.ui" line="6815"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5454"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5714"/>
        <source>Hz</source>
        <translation>Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2252"/>
        <location filename="../mainwindow.ui" line="3220"/>
        <location filename="../mainwindow.ui" line="5002"/>
        <location filename="../mainwindow.ui" line="5773"/>
        <location filename="../mainwindow.ui" line="6910"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5456"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5513"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5615"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5722"/>
        <source>Position:</source>
        <translation>Положение:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2259"/>
        <location filename="../mainwindow.ui" line="3189"/>
        <location filename="../mainwindow.ui" line="5009"/>
        <location filename="../mainwindow.ui" line="5780"/>
        <location filename="../mainwindow.ui" line="6958"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5509"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5616"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5663"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5728"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2269"/>
        <location filename="../mainwindow.ui" line="3213"/>
        <location filename="../mainwindow.ui" line="5019"/>
        <location filename="../mainwindow.ui" line="5790"/>
        <location filename="../mainwindow.ui" line="6917"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5458"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5512"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5617"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5664"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5723"/>
        <source>rad</source>
        <translation>рад</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2276"/>
        <location filename="../mainwindow.ui" line="3227"/>
        <location filename="../mainwindow.ui" line="5026"/>
        <location filename="../mainwindow.ui" line="5797"/>
        <location filename="../mainwindow.ui" line="6903"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5459"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5514"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5618"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5665"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5721"/>
        <source>Velocity:</source>
        <translation>Скорость:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2283"/>
        <location filename="../mainwindow.ui" line="3169"/>
        <location filename="../mainwindow.ui" line="5033"/>
        <location filename="../mainwindow.ui" line="5804"/>
        <location filename="../mainwindow.ui" line="6924"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5460"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5507"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5619"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5666"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5724"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2293"/>
        <location filename="../mainwindow.ui" line="3199"/>
        <location filename="../mainwindow.ui" line="5043"/>
        <location filename="../mainwindow.ui" line="5814"/>
        <location filename="../mainwindow.ui" line="6896"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5461"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5510"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5620"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5667"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5720"/>
        <source>rad/s</source>
        <translation>рад/с</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2300"/>
        <location filename="../mainwindow.ui" line="3234"/>
        <location filename="../mainwindow.ui" line="5050"/>
        <location filename="../mainwindow.ui" line="5821"/>
        <location filename="../mainwindow.ui" line="6951"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5462"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5621"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5668"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5727"/>
        <source>Torque:</source>
        <translation>Момент:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2307"/>
        <location filename="../mainwindow.ui" line="3179"/>
        <location filename="../mainwindow.ui" line="5057"/>
        <location filename="../mainwindow.ui" line="5828"/>
        <location filename="../mainwindow.ui" line="6934"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5463"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5508"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5622"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5669"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5725"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2317"/>
        <location filename="../mainwindow.ui" line="3241"/>
        <location filename="../mainwindow.ui" line="5067"/>
        <location filename="../mainwindow.ui" line="5838"/>
        <location filename="../mainwindow.ui" line="6944"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5516"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5623"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5670"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5726"/>
        <source>N·m</source>
        <translation>Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2350"/>
        <location filename="../mainwindow.ui" line="3281"/>
        <location filename="../mainwindow.ui" line="4282"/>
        <location filename="../mainwindow.ui" line="5100"/>
        <location filename="../mainwindow.ui" line="5871"/>
        <location filename="../mainwindow.ui" line="6994"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5466"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5519"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5570"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5625"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5672"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5730"/>
        <source>Live Signal</source>
        <translation>Отображаемый сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5737"/>
        <source>Open last result</source>
        <translation>Открыть последний результат</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5739"/>
        <source>TESTBENCH</source>
        <translation>СТЕНД</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5740"/>
        <source>CAN interface</source>
        <translation>CAN-интерфейс</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7302"/>
        <location filename="../mainwindow.ui" line="7330"/>
        <location filename="../mainwindow.ui" line="7358"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5741"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5743"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5745"/>
        <source>Configure…</source>
        <translation>Настроить…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7316"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5742"/>
        <source>Actuator</source>
        <translation>Привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7344"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5744"/>
        <source>Testbench</source>
        <translation>Стенд</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2090"/>
        <location filename="../mainwindow.ui" line="3038"/>
        <location filename="../mainwindow.ui" line="4820"/>
        <location filename="../mainwindow.ui" line="5598"/>
        <location filename="../mainwindow.ui" line="6652"/>
        <location filename="../mainwindow.cpp" line="2297"/>
        <location filename="../mainwindow.cpp" line="2689"/>
        <location filename="../mainwindow.cpp" line="3167"/>
        <location filename="../mainwindow.cpp" line="3557"/>
        <location filename="../mainwindow.cpp" line="4219"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5449"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5504"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5607"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5654"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5708"/>
        <source>Run Test</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2558"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5478"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="257"/>
        <location filename="../mainwindow.ui" line="2662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5481"/>
        <source>k_t</source>
        <translation>k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="223"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5345"/>
        <source>MCU Temp</source>
        <translation>Температура MCU</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="428"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5364"/>
        <source>RESULT</source>
        <translation>РЕЗУЛЬТАТ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="907"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5394"/>
        <source>COMPARE</source>
        <translation>СРАВНЕНИЕ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2041"/>
        <location filename="../mainwindow.ui" line="2964"/>
        <location filename="../mainwindow.ui" line="6111"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5447"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5501"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5685"/>
        <source>Signal</source>
        <translation>Сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2051"/>
        <location filename="../mainwindow.ui" line="2974"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5448"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5502"/>
        <source>Position controller</source>
        <translation>Регулятор положения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2137"/>
        <location filename="../mainwindow.ui" line="3085"/>
        <location filename="../mainwindow.ui" line="4872"/>
        <location filename="../mainwindow.ui" line="5650"/>
        <location filename="../mainwindow.ui" line="6704"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5450"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5505"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5608"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5655"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5709"/>
        <source>Preview</source>
        <translation>Предпросмотр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2669"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5482"/>
        <source>I_Kp</source>
        <translation>I_Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2720"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5487"/>
        <source>I_Kd</source>
        <translation>I_Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2734"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5489"/>
        <source>I_Ki</source>
        <translation>I_Ki</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2773"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5490"/>
        <source>Trajectory Form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2792"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5492"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2802"/>
        <location filename="../mainwindow.ui" line="3514"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5493"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5534"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2945"/>
        <location filename="../mainwindow.ui" line="4088"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5500"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5561"/>
        <source> N·m/A</source>
        <translation> Н·м/А</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2984"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5503"/>
        <source>Drive registers</source>
        <translation>Регистры привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3460"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5530"/>
        <source>Trajectory</source>
        <translation>Траектория</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3494"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5532"/>
        <source>Sin</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3562"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5535"/>
        <source>Step Targets</source>
        <translation>Желаемые значения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3629"/>
        <location filename="../mainwindow.ui" line="5313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5539"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5638"/>
        <source> rad/s</source>
        <translation> рад/с</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5541"/>
        <source> N·m</source>
        <translation> Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3770"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5544"/>
        <source>Trajectory Targets</source>
        <translation>Желаемые значения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2903"/>
        <location filename="../mainwindow.ui" line="3920"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5499"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5551"/>
        <source>+derivative</source>
        <translation>+производная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3987"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5555"/>
        <source>Brake</source>
        <translation>Тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4060"/>
        <location filename="../mainwindow.cpp" line="1597"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5558"/>
        <source>Run</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4069"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5559"/>
        <source>Registers</source>
        <translation>Регистры</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4075"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5560"/>
        <source>Torque const</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4107"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5562"/>
        <source>Current Kp</source>
        <translation>Kp тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4136"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5563"/>
        <source>Current Ki</source>
        <translation>Ki тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4165"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5564"/>
        <source>Current Kd</source>
        <translation>Kd тока</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5565"/>
        <source>Write</source>
        <translation>Записать</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4201"/>
        <location filename="../mainwindow.ui" line="4208"/>
        <location filename="../mainwindow.ui" line="4215"/>
        <location filename="../mainwindow.ui" line="4222"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5566"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5567"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5568"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5569"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4321"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5574"/>
        <source>Ext Velocity</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4326"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5575"/>
        <source>Ext Torque</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4694"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5603"/>
        <source>First Current</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4662"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5601"/>
        <source>Last Current</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4971"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5611"/>
        <source>Set Current:</source>
        <translation>Заданный ток:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5339"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5640"/>
        <source>Stages</source>
        <translation>Этапы</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5382"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5644"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5478"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5653"/>
        <source>Loaded</source>
        <translation>Нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5444"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5649"/>
        <source>Stall</source>
        <translation>Стопор</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="189"/>
        <location filename="../mainwindow.ui" line="4331"/>
        <location filename="../mainwindow.ui" line="5139"/>
        <location filename="../mainwindow.cpp" line="224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5344"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5576"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5629"/>
        <source>Motor Temp</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4353"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5579"/>
        <source>Play/Pause Plot Data</source>
        <translation>Пауза/продолжить отрисовку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4373"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5582"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="800"/>
        <location filename="../mainwindow.ui" line="1479"/>
        <location filename="../mainwindow.ui" line="4400"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5385"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5415"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5583"/>
        <source>X:</source>
        <translation>X:</translation>
    </message>
    <message>
        <source>Select test…</source>
        <translation type="vanished">Выберите проверку…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="469"/>
        <location filename="../mainwindow.ui" line="954"/>
        <location filename="../mainwindow.ui" line="1628"/>
        <location filename="../mainwindow.ui" line="2494"/>
        <location filename="../mainwindow.ui" line="3425"/>
        <location filename="../mainwindow.ui" line="4553"/>
        <location filename="../mainwindow.ui" line="5249"/>
        <location filename="../mainwindow.ui" line="6015"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5367"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5397"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5427"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5475"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5528"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5595"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5635"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5681"/>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="807"/>
        <location filename="../mainwindow.ui" line="828"/>
        <location filename="../mainwindow.ui" line="849"/>
        <location filename="../mainwindow.ui" line="870"/>
        <location filename="../mainwindow.ui" line="1486"/>
        <location filename="../mainwindow.ui" line="1507"/>
        <location filename="../mainwindow.ui" line="1528"/>
        <location filename="../mainwindow.ui" line="1549"/>
        <location filename="../mainwindow.ui" line="4407"/>
        <location filename="../mainwindow.ui" line="4428"/>
        <location filename="../mainwindow.ui" line="4449"/>
        <location filename="../mainwindow.ui" line="4470"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5386"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5388"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5390"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5416"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5420"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5422"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5584"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5586"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5588"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5590"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="821"/>
        <location filename="../mainwindow.ui" line="1500"/>
        <location filename="../mainwindow.ui" line="4421"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5387"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5417"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5585"/>
        <source>Y:</source>
        <translation>Y:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="842"/>
        <location filename="../mainwindow.ui" line="1521"/>
        <location filename="../mainwindow.ui" line="4442"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5389"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5419"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5587"/>
        <source>Dist X:</source>
        <translation>ΔX:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="863"/>
        <location filename="../mainwindow.ui" line="1542"/>
        <location filename="../mainwindow.ui" line="4463"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5391"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5421"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5589"/>
        <source>Dist Y:</source>
        <translation>ΔY:</translation>
    </message>
    <message>
        <source>First Torque</source>
        <translation type="vanished">Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4006"/>
        <location filename="../mainwindow.ui" line="4669"/>
        <location filename="../mainwindow.ui" line="4701"/>
        <location filename="../mainwindow.ui" line="4733"/>
        <location filename="../mainwindow.ui" line="5356"/>
        <location filename="../mainwindow.ui" line="5406"/>
        <location filename="../mainwindow.ui" line="5425"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5557"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5602"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5604"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5606"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5642"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5647"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5648"/>
        <source> A</source>
        <translation> А</translation>
    </message>
    <message>
        <source>Last Torque</source>
        <translation type="vanished">Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5651"/>
        <source>Last Ext Current</source>
        <translation>Конечный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5650"/>
        <source>First Ext Current</source>
        <translation>Начальный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5645"/>
        <source>Ref Velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5742"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5658"/>
        <source>External Current:</source>
        <translation>Ток тормоза:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4988"/>
        <location filename="../mainwindow.ui" line="5759"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5613"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5660"/>
        <source>A</source>
        <translation>А</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6280"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5696"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5698"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6199"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5690"/>
        <source>Step Kp</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6319"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5699"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6326"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5700"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6273"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5695"/>
        <source>Step Frequency</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6167"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5689"/>
        <source>Kp sweep</source>
        <translation>Перебор Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6387"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5703"/>
        <source>Step Kd</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6231"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5692"/>
        <source>Kd sweep</source>
        <translation>Перебор Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6829"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5715"/>
        <source>Current Kp:</source>
        <translation>Текущий Kp:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6853"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5717"/>
        <source>Current Kd:</source>
        <translation>Текущий Kd:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="7149"/>
        <location filename="../mainwindow.cpp" line="6030"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5735"/>
        <source>No actuator connected</source>
        <translation>Привод не подключён</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="218"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="220"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3993"/>
        <location filename="../mainwindow.cpp" line="222"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5556"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="713"/>
        <source>Live Test was stopped: %1</source>
        <translation>Ручной режим остановлен: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="717"/>
        <source>Live Test stopped</source>
        <translation>Ручной режим остановлен</translation>
    </message>
    <message>
        <source>Saving plots is not available yet.</source>
        <translation type="vanished">Сохранение графиков пока недоступно.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="743"/>
        <location filename="../mainwindow.cpp" line="4945"/>
        <source>No file was selected.</source>
        <translation>Файл не выбран.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="767"/>
        <location filename="../mainwindow.cpp" line="4952"/>
        <source>Saved to %1.</source>
        <translation>Сохранено в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="769"/>
        <location filename="../mainwindow.cpp" line="4930"/>
        <location filename="../mainwindow.cpp" line="4954"/>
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
        <location filename="../mainwindow.cpp" line="1600"/>
        <source>Starting...</source>
        <translation>Запуск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1603"/>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1606"/>
        <location filename="../mainwindow.cpp" line="2299"/>
        <location filename="../mainwindow.cpp" line="2691"/>
        <location filename="../mainwindow.cpp" line="3169"/>
        <location filename="../mainwindow.cpp" line="3559"/>
        <location filename="../mainwindow.cpp" line="4222"/>
        <source>Stopping...</source>
        <translation>Остановка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1727"/>
        <source>No changes to write.</source>
        <translation>Нет изменений для записи.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1732"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>Запись %n регистра; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1750"/>
        <source>Some registers were not written</source>
        <translation>Часть регистров не записана</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1763"/>
        <source>Registers written.</source>
        <translation>Регистры записаны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1782"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>Тормоз не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1790"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>Датчик момента DYN-200 не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1882"/>
        <location filename="../mainwindow.cpp" line="2405"/>
        <location filename="../mainwindow.cpp" line="2790"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>Амплитуда должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1884"/>
        <location filename="../mainwindow.cpp" line="2408"/>
        <location filename="../mainwindow.cpp" line="2792"/>
        <source>The frequency must be greater than zero.</source>
        <translation>Частота должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2008"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>Привод не присылает телеметрию (voltbro.foc.State), поэтому проверке нечего записывать.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2014"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>Вал вращается со скоростью %1 рад/с. Дождитесь остановки вала перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2028"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>Вал находится в положении %1 %2. Задание по положению начинается с нуля, поэтому при старте проверки привод переместит вал в ноль.

Запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2067"/>
        <source>%1 h %2 min</source>
        <translation>%1 ч %2 мин</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2068"/>
        <source>%1 min %2 s</source>
        <translation>%1 мин %2 с</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2069"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="2082"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуту, заданного в «Параметрах».</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуты, заданного в «Параметрах».</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минут, заданного в «Параметрах».</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2086"/>
        <source>Start the test?</source>
        <translation>Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2087"/>
        <location filename="../mainwindow.cpp" line="3877"/>
        <source>Continue</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2099"/>
        <location filename="../mainwindow.cpp" line="2499"/>
        <location filename="../mainwindow.cpp" line="2941"/>
        <location filename="../mainwindow.cpp" line="3363"/>
        <location filename="../mainwindow.cpp" line="3930"/>
        <source>Preparing...</source>
        <translation>Подготовка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2102"/>
        <location filename="../mainwindow.cpp" line="2502"/>
        <location filename="../mainwindow.cpp" line="2944"/>
        <location filename="../mainwindow.cpp" line="3366"/>
        <location filename="../mainwindow.cpp" line="3933"/>
        <source>Finishing...</source>
        <translation>Завершение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2149"/>
        <source>Running: period %1/%2</source>
        <translation>Выполняется: период %1/%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2158"/>
        <location filename="../mainwindow.cpp" line="2550"/>
        <location filename="../mainwindow.cpp" line="3012"/>
        <location filename="../mainwindow.cpp" line="3428"/>
        <source>Cancelled.</source>
        <translation>Отменено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2161"/>
        <location filename="../mainwindow.cpp" line="2553"/>
        <location filename="../mainwindow.cpp" line="3015"/>
        <location filename="../mainwindow.cpp" line="3431"/>
        <source>The test did not start.</source>
        <translation>Проверка не запустилась.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2166"/>
        <location filename="../mainwindow.cpp" line="2558"/>
        <location filename="../mainwindow.cpp" line="3019"/>
        <location filename="../mainwindow.cpp" line="3435"/>
        <source>The test did not start: %1</source>
        <translation>Проверка не запустилась: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2182"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>Исходные значения kt, kp, ki и kd, возможно, не были восстановлены: %1

Проверьте их в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2198"/>
        <location filename="../mainwindow.cpp" line="2578"/>
        <location filename="../mainwindow.cpp" line="3043"/>
        <location filename="../mainwindow.cpp" line="3463"/>
        <location filename="../mainwindow.cpp" line="4072"/>
        <source>Stopped.</source>
        <translation>Остановлено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2199"/>
        <location filename="../mainwindow.cpp" line="2579"/>
        <location filename="../mainwindow.cpp" line="3044"/>
        <location filename="../mainwindow.cpp" line="3464"/>
        <location filename="../mainwindow.cpp" line="4072"/>
        <source>Stopped: %1</source>
        <translation>Остановлено: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2203"/>
        <source>Trajectory Response stopped</source>
        <translation>Отработка траектории остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2044"/>
        <source>The test was stopped before the end.</source>
        <translation>Проверка остановлена до завершения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="563"/>
        <source>Shaded: the averaged part of each half-wave. kt is set to 1.0 for the test and restored afterwards.</source>
        <translation>Заливка — усредняемая часть каждой полуволны. На время испытания kt = 1.0, затем значение восстанавливается.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1962"/>
        <source>The torque sensor is not connected, so the torque_dyno column will be empty.

%1

Start the test anyway?</source>
        <translation>Датчик момента не подключён, поэтому колонка torque_dyno будет пустой.

%1

Всё равно запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2045"/>
        <source>The test was stopped: %1</source>
        <translation>Проверка остановлена: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2046"/>
        <source>Save the data collected so far?</source>
        <translation>Сохранить уже собранные данные?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2204"/>
        <location filename="../mainwindow.cpp" line="2584"/>
        <location filename="../mainwindow.cpp" line="3048"/>
        <location filename="../mainwindow.cpp" line="3468"/>
        <location filename="../mainwindow.cpp" line="4076"/>
        <source>Stopped; the data were discarded.</source>
        <translation>Остановлено, данные не сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2223"/>
        <location filename="../mainwindow.cpp" line="2601"/>
        <location filename="../mainwindow.cpp" line="3062"/>
        <location filename="../mainwindow.cpp" line="3486"/>
        <location filename="../mainwindow.cpp" line="4091"/>
        <source>Calculating...</source>
        <translation>Расчёт...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2231"/>
        <location filename="../mainwindow.cpp" line="2614"/>
        <location filename="../mainwindow.cpp" line="3086"/>
        <location filename="../mainwindow.cpp" line="3492"/>
        <location filename="../mainwindow.cpp" line="4098"/>
        <source>Saving...</source>
        <translation>Сохранение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2244"/>
        <location filename="../mainwindow.cpp" line="2628"/>
        <location filename="../mainwindow.cpp" line="3105"/>
        <location filename="../mainwindow.cpp" line="3505"/>
        <location filename="../mainwindow.cpp" line="4122"/>
        <source>The test could not be saved.</source>
        <translation>Не удалось сохранить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2246"/>
        <location filename="../mainwindow.cpp" line="2630"/>
        <location filename="../mainwindow.cpp" line="3107"/>
        <location filename="../mainwindow.cpp" line="3507"/>
        <location filename="../mainwindow.cpp" line="4124"/>
        <source>The test could not be saved: %1</source>
        <translation>Не удалось сохранить проверку: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2248"/>
        <location filename="../mainwindow.cpp" line="2635"/>
        <location filename="../mainwindow.cpp" line="3112"/>
        <location filename="../mainwindow.cpp" line="3516"/>
        <location filename="../mainwindow.cpp" line="4139"/>
        <source>Done: %1</source>
        <translation>Готово: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2249"/>
        <location filename="../mainwindow.cpp" line="2653"/>
        <location filename="../mainwindow.cpp" line="3131"/>
        <location filename="../mainwindow.cpp" line="3529"/>
        <location filename="../mainwindow.cpp" line="4163"/>
        <source>Test saved to %1.</source>
        <translation>Проверка сохранена в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2300"/>
        <location filename="../mainwindow.cpp" line="2692"/>
        <location filename="../mainwindow.cpp" line="3170"/>
        <location filename="../mainwindow.cpp" line="3560"/>
        <location filename="../mainwindow.cpp" line="4223"/>
        <source>Stop Test</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2303"/>
        <location filename="../mainwindow.cpp" line="2695"/>
        <location filename="../mainwindow.cpp" line="3173"/>
        <location filename="../mainwindow.cpp" line="3563"/>
        <location filename="../mainwindow.cpp" line="4189"/>
        <location filename="../mainwindow.cpp" line="4226"/>
        <source>Ready</source>
        <translation>Готово к запуску</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2412"/>
        <location filename="../mainwindow.cpp" line="2795"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>Конечная частота не может быть меньше начальной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2414"/>
        <location filename="../mainwindow.cpp" line="2797"/>
        <location filename="../mainwindow.cpp" line="2806"/>
        <location filename="../mainwindow.cpp" line="2811"/>
        <location filename="../mainwindow.cpp" line="3264"/>
        <location filename="../mainwindow.cpp" line="3666"/>
        <source>The step must be greater than zero.</source>
        <translation>Шаг должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2539"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>Шаг %1/%2: %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2583"/>
        <source>Frequency Response stopped</source>
        <translation>АФЧХ: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2640"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>Полоса пропускания выше максимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2644"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>Полоса пропускания ниже минимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2647"/>
        <source>No frequency could be measured.</source>
        <translation>Не удалось измерить ни одной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2804"/>
        <source>The last Kp must not be below the first one.</source>
        <translation>Конечный Kp не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2809"/>
        <source>The last Kd must not be below the first one.</source>
        <translation>Конечный Kd не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2819"/>
        <source>The grid has %1 pairs of gains; at most %2 can be run. Make the Kp or Kd step larger.</source>
        <translation>В сетке %1 пар коэффициентов, допускается не больше %2. Увеличьте шаг Kp или Kd.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2873"/>
        <source>Runs: %1 (%2 Kp × %3 Kd) · Frequencies per run: %4 · Duration: up to %5</source>
        <translation>Прогонов: %1 (%2 Kp × %3 Kd) · Частот в прогоне: %4 · Длительность: до %5</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2989"/>
        <source>Kp %1, Kd %2 — %3 Hz (pair %4/%5)</source>
        <translation>Kp %1, Kd %2 — %3 Гц (пара %4/%5)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3047"/>
        <source>Bandwidth stopped</source>
        <translation>Полоса пропускания: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3116"/>
        <source>Best: Kp %1, Kd %2 — %3 Hz</source>
        <translation>Лучшая пара: Kp %1, Kd %2 — %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3121"/>
        <source>No bandwidth could be determined.</source>
        <translation>Не удалось определить полосу пропускания ни для одной пары.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3258"/>
        <source>The current must be greater than zero.</source>
        <translation>Ток должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3262"/>
        <location filename="../mainwindow.cpp" line="3664"/>
        <source>The last current must not be below the first one.</source>
        <translation>Конечный ток не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3311"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set the current.</source>
        <translation>Передаточное отношение привода (gear) ещё не известно, а без него нельзя задать ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3318"/>
        <source>The test measures the torque with the DYN-200 torque sensor, which is not connected.

%1</source>
        <translation>Проверка измеряет момент датчиком DYN-200, а он не подключён.

%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3326"/>
        <source>The motor is driven with current in both directions, and the brake is not used: make sure the shaft is held.

kt is set to 1.0 for the test and restored afterwards.

Start the test?</source>
        <translation>На двигатель подаётся ток в обоих направлениях, тормоз не используется: убедитесь, что вал зафиксирован.

На время проверки kt устанавливается в 1.0, после неё исходное значение восстанавливается.

Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3417"/>
        <source>Step %1/%2: %3 A</source>
        <translation>Шаг %1/%2: %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3453"/>
        <location filename="../mainwindow.cpp" line="4021"/>
        <source>The original value of kt may not have been written back: %1

Check it in the Live Test panel.</source>
        <translation>Исходное значение kt, возможно, не восстановлено: %1

Проверьте его в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3467"/>
        <source>Get k_t stopped</source>
        <translation>Получение k_t остановлено</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3518"/>
        <source>k_t: %1 (+), %2 (-), mean %3 N·m/A</source>
        <translation>k_t: %1 (+), %2 (−), среднее %3 Н·м/А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3522"/>
        <source>The torque constant could not be measured in both directions.</source>
        <translation>Не удалось измерить моментную постоянную в обоих направлениях.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3526"/>
        <source>k_t is negative: check the sign of the torque scale in Preferences.</source>
        <translation>k_t отрицательна: проверьте знак коэффициента момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3671"/>
        <source>Select at least one stage.</source>
        <translation>Выберите хотя бы один этап.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3725"/>
        <source>These testbench devices are not connected: %1.

%2</source>
        <translation>Не подключены устройства стенда: %1.

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3758"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set and measure the current.</source>
        <translation>Передаточное число привода (gear) ещё неизвестно, а без него проверка не может задавать и измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3764"/>
        <source>The torque constant of the actuator (kt) is not known yet, and the test needs it to measure the current.</source>
        <translation>Моментная постоянная привода (kt) ещё неизвестна, а без неё проверка не может измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3770"/>
        <source>The stall current limit is zero: check max_i of the actuator and the stall settings in Preferences.</source>
        <translation>Предел тока стопорения равен нулю: проверьте max_i привода и параметры стопорения в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3787"/>
        <source>The selected stages need testbench devices that are not connected: %1.

%2</source>
        <translation>Для выбранных этапов нужны устройства стенда, которые не подключены: %1.

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3847"/>
        <source>Disconnect the actuator shaft from the brake so that it turns without load. Make sure the shaft is free and nothing gets in the way of its rotation. Press Continue to measure the no-load characteristics.</source>
        <translation>Разомкните механическую связь вала привода с тормозом, чтобы вал вращался без нагрузки. Убедитесь, что вал свободен и ничто не мешает вращению. Нажмите «Продолжить» для снятия характеристик холостого хода.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3852"/>
        <source>Connect the brake to the actuator shaft through the coupling and the torque sensor. Press Continue to measure the load characteristic.</source>
        <translation>Подключите тормоз к валу привода через муфту и датчик момента. Нажмите «Продолжить» для снятия нагрузочной характеристики.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3857"/>
        <source>Remove the brake and fit a mechanical stop in its place that locks the shaft rigidly. Press Continue to measure the stall characteristics.</source>
        <translation>Снимите тормоз и установите вместо него механический стопор, жёстко фиксирующий вал. Нажмите «Продолжить» для снятия характеристик стопорения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3860"/>
        <source>The actuator will stand under current without turning and heats up quickly. The current rises in %1 steps of %2 s up to %3 A; kt is set to 1.0 for the stage and restored afterwards.</source>
        <translation>Привод будет стоять под током без вращения и быстро нагреваться. Ток растёт %1 ступенями по %2 с до %3 А; на время этапа kt устанавливается равным 1.0, затем восстанавливается.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3878"/>
        <source>Skip stage</source>
        <translation>Пропустить этап</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3879"/>
        <source>Abort test</source>
        <translation>Прервать проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3898"/>
        <location filename="../mainwindow.cpp" line="3899"/>
        <source>The actuator is no longer connected.</source>
        <translation>Привод больше не подключён.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3987"/>
        <source>%1 A (%2/%3)</source>
        <translation>%1 А (%2/%3)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4004"/>
        <source>The stage did not start: %1</source>
        <translation>Этап не запустился: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4070"/>
        <source>No stage was run.</source>
        <translation>Ни один этап не выполнен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4075"/>
        <source>Performance stopped</source>
        <translation>Проверка «Производительность» остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4142"/>
        <source>No-load: %1 %2, %3 A</source>
        <translation>Холостой ход: %1 %2, %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4147"/>
        <source>Max efficiency: %1 % at %2 N·m</source>
        <translation>Макс. КПД: %1 % при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4150"/>
        <source>Max power: %1 W at %2 N·m</source>
        <translation>Макс. мощность: %1 Вт при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4155"/>
        <source>Stall: %1 N·m, %2 A</source>
        <translation>Стопор: %1 Н·м, %2 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4159"/>
        <source>The torque is negative: check the sign of the torque scale in Preferences.</source>
        <translation>Момент отрицательный: проверьте знак коэффициента момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4199"/>
        <source>no-load</source>
        <translation>холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4202"/>
        <source>loaded</source>
        <translation>нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4205"/>
        <source>stall</source>
        <translation>стопор</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4208"/>
        <source>Stage %1/%2: %3</source>
        <translation>Этап %1/%2: %3</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4274"/>
        <source>Test results</source>
        <translation>Результаты проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4378"/>
        <source>The test being compared</source>
        <translation>Основная проверка сравнения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4496"/>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4497"/>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4514"/>
        <location filename="../mainwindow.cpp" line="4532"/>
        <source>Rename test</source>
        <translation>Переименование проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4515"/>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4546"/>
        <source>Renamed to %1.</source>
        <translation>Переименовано в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4558"/>
        <location filename="../mainwindow.cpp" line="4588"/>
        <source>Delete test</source>
        <translation>Удаление проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4559"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>Удалить проверку «%1» (%2 %3) со всеми её файлами?

Папка удаляется безвозвратно, без перемещения в корзину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4586"/>
        <source>Deleted %1.</source>
        <translation>Удалено: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4667"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>Эти значения исходной проверки выходят за пределы, допустимые сейчас, и были скорректированы:
%1

Проверьте их перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4899"/>
        <source>Write the mean torque constant of this test into the kt register of the actuator?

Current value: %1
New value: %2</source>
        <translation>Записать среднюю моментную постоянную этой проверки в регистр kt привода?

Текущее значение: %1
Новое значение: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4913"/>
        <source>Writing k_t = %1 into the actuator.</source>
        <translation>Запись k_t = %1 в привод.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4927"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 уже существует. Перезаписать?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4928"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>Эти файлы уже существуют:
%1

Перезаписать их?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5028"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>Это основная проверка сравнения. Выберите другую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5032"/>
        <location filename="../mainwindow.cpp" line="6322"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>Сравнивать можно только проверки одного типа.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5306"/>
        <source>The connection to the actuator is not active.

Connect now? The test starts as soon as the actuator is ready.</source>
        <translation>Нет подключения к приводу.

Подключиться сейчас? Проверка начнётся, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5308"/>
        <source>The connection to the actuator is not active.

Connect now? %1 opens as soon as the actuator is ready.</source>
        <translation>Нет подключения к приводу.

Подключиться сейчас? «%1» откроется, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5376"/>
        <source>The actuator has not reported its state in time. Try again once its readings appear in the header.</source>
        <translation>Привод не сообщил своё состояние вовремя. Повторите попытку, когда его показания появятся в верхней панели.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5393"/>
        <source>Connected. The actuator&apos;s limits and registers changed some of the conditions: check them and press Run Test.</source>
        <translation>Подключено. Пределы и регистры привода изменили часть условий: проверьте их и нажмите кнопку «Пуск».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6123"/>
        <source>Node ID: %1, Model: %2</source>
        <translation>Node ID: %1, модель: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6128"/>
        <source>Node ID: %1, restarting</source>
        <translation>Node ID: %1, перезапуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6131"/>
        <source>No actuator answered on %1.</source>
        <translation>Ни один привод не ответил на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6147"/>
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
        <location filename="../mainwindow.cpp" line="3126"/>
        <source>Pairs with the bandwidth outside the swept range: %1. The end of the range was recorded for them.</source>
        <translation>Пар, у которых полоса пропускания вне диапазона частот: %1. Для них записана граница диапазона.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5249"/>
        <location filename="../mainwindow.cpp" line="6180"/>
        <source>Disconnect</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5223"/>
        <location filename="../mainwindow.cpp" line="5249"/>
        <location filename="../mainwindow.cpp" line="6025"/>
        <location filename="../mainwindow.cpp" line="6181"/>
        <location filename="../mainwindow.cpp" line="6311"/>
        <location filename="../mainwindow.cpp" line="6336"/>
        <source>Connecting...</source>
        <translation>Подключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="521"/>
        <location filename="../mainwindow.cpp" line="546"/>
        <source>Duration: %1</source>
        <translation>Длительность: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="530"/>
        <source>%1 frequencies · Duration: %2</source>
        <translation>Частот: %1 · Длительность: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="547"/>
        <source>One of %1 runs · %2 each</source>
        <translation>Один прогон из %1 · %2 каждый</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="559"/>
        <source>Steps: %1 · Duration: %2</source>
        <translation>Ступеней: %1 · Длительность: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="578"/>
        <source>Stages: %1 · Duration: %2 + bench setup</source>
        <translation>Стадий: %1 · Длительность: %2 + сборка стенда</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5105"/>
        <source>Resume</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5105"/>
        <source>Pause</source>
        <translation>Пауза</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5220"/>
        <location filename="../mainwindow.cpp" line="5249"/>
        <location filename="../mainwindow.cpp" line="6021"/>
        <location filename="../mainwindow.cpp" line="6179"/>
        <source>Disconnecting...</source>
        <translation>Отключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5226"/>
        <source>Connected to actuator node %1</source>
        <translation>Подключено к приводу, узел %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5231"/>
        <location filename="../mainwindow.cpp" line="6034"/>
        <source>The actuator is restarting</source>
        <translation>Привод перезапускается</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5232"/>
        <source>Connected, no actuator found</source>
        <translation>Подключено, привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5235"/>
        <location filename="../mainwindow.cpp" line="6089"/>
        <source>Not connected</source>
        <translation>Не подключено</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5275"/>
        <location filename="../mainwindow.cpp" line="5283"/>
        <location filename="../mainwindow.cpp" line="5565"/>
        <location filename="../mainwindow.cpp" line="5596"/>
        <source>Connection failed</source>
        <translation>Ошибка подключения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5276"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>CAN-интерфейс привода не выбран. Выберите его в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5284"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

Проверьте интерфейс или выберите другой в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5291"/>
        <location filename="../mainwindow.cpp" line="6026"/>
        <source>Listening for actuators on %1...</source>
        <translation>Поиск приводов на %1...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5423"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>Остановка проверки перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5426"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>Остановка ручного режима перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5438"/>
        <source>Disconnected.</source>
        <translation>Отключено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5486"/>
        <source>The connection to the testbench board was lost: %1</source>
        <translation>Потеряна связь с платой стенда: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5488"/>
        <source>The torque sensor stopped sending readings: %1</source>
        <translation>Датчик момента перестал присылать показания: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5494"/>
        <source>Torque sensor lost</source>
        <translation>Датчик момента потерян</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5495"/>
        <source>%1

The plot has been switched to Torque.</source>
        <translation>%1

График переключён на «Момент».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5539"/>
        <location filename="../mainwindow.cpp" line="5576"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>Ни один привод VBDrive не ответил на %1 за %2 с.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5546"/>
        <location filename="../mainwindow.cpp" line="5550"/>
        <source>These devices are not connected: %1.</source>
        <translation>Не подключены устройства: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5584"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>Другие узлы Cyphal на шине: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5618"/>
        <source>Connected to the testbench board; no actuator found on %1.</source>
        <translation>Подключено к плате стенда; на %1 привод не найден.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="5620"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>Подключено к %1: найден %n привод.</numerusform>
            <numerusform>Подключено к %1: найдено %n привода.</numerusform>
            <numerusform>Подключено к %1: найдено %n приводов.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5630"/>
        <source>node %1 (%2)</source>
        <translation>узел %1 (%2)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5633"/>
        <source>Actuator fault</source>
        <translation>Авария привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5634"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>Эти приводы сообщают об аварии (is_fault = 1): %1.

Проверки на них нельзя запускать, пока авария не устранена.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5649"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>Привод %1 (узел %2) появился на шине и сообщает об аварии.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5652"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>Привод %1 (узел %2) появился на шине.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5727"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5778"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>Привод (узел %1) перестал отправлять heartbeat.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5802"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод %1 (узел %2) перестал отвечать после записи регистров; ожидание его перезапуска...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5823"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>Привод %1 (узел %2) перестал отправлять heartbeat. Соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5832"/>
        <source>Connection lost</source>
        <translation>Связь потеряна</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5850"/>
        <source>Actuator node %1 is back.</source>
        <translation>Привод (узел %1) снова на связи.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5979"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5529"/>
        <source>actuator</source>
        <translation>привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3722"/>
        <location filename="../mainwindow.cpp" line="3781"/>
        <location filename="../mainwindow.cpp" line="3782"/>
        <location filename="../mainwindow.cpp" line="5531"/>
        <source>torque sensor</source>
        <translation>датчик момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3720"/>
        <location filename="../mainwindow.cpp" line="3778"/>
        <location filename="../mainwindow.cpp" line="3779"/>
        <location filename="../mainwindow.cpp" line="5533"/>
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
        <location filename="../mainwindow.cpp" line="5554"/>
        <location filename="../mainwindow.cpp" line="6041"/>
        <source>Testbench is not fully ready</source>
        <translation>Стенд готов не полностью</translation>
    </message>
    <message>
        <source>These devices are not connected: %1</source>
        <translation type="vanished">Не подключены устройства: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5556"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>Проверьте физическое подключение или настройте устройства в окне «Параметры»</translation>
    </message>
    <message>
        <source>This test is not available yet.</source>
        <translation type="vanished">Эта проверка пока недоступна.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6269"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>Подключитесь к приводу, чтобы повторить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6295"/>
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
        <location filename="../mainwindow.cpp" line="5365"/>
        <location filename="../mainwindow.cpp" line="6313"/>
        <location filename="../mainwindow.cpp" line="6343"/>
        <source>No actuator found.</source>
        <translation>Привод не найден.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6287"/>
        <location filename="../mainwindow.cpp" line="6345"/>
        <source>The actuator is busy.</source>
        <translation>Привод занят.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6022"/>
        <source>The link closes once the actuator has been switched off.</source>
        <translation>Связь будет закрыта, как только привод будет выключен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6031"/>
        <source>Connect to start a new test. Previous results can be viewed without a connection.</source>
        <translation>Подключитесь, чтобы начать новую проверку. Предыдущие результаты можно смотреть без подключения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6035"/>
        <source>It is picked up again as soon as it is back on the bus.</source>
        <translation>Он будет подхвачен снова, как только вернётся на шину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6037"/>
        <source>No actuator found</source>
        <translation>Привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6038"/>
        <source>An actuator is picked up as soon as it appears on %1.</source>
        <translation>Привод будет подхвачен, как только появится на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6042"/>
        <source>Tests that need the missing devices are not available. Check the physical connection or configure the devices below.</source>
        <translation>Проверки, которым нужны отсутствующие устройства, недоступны. Проверьте физическое подключение или настройте устройства ниже.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6047"/>
        <source>Testbench is ready</source>
        <translation>Стенд готов</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6048"/>
        <source>Choose a test in the New Test list on the left.</source>
        <translation>Выберите проверку в списке «Новая проверка» слева.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6073"/>
        <source>%1: %2, %3 %4</source>
        <translation>%1: %2, %3 %4</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6097"/>
        <source>%1 (actuator)</source>
        <translation>%1 (привод)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6098"/>
        <source>%1 (actuator), %2 (testbench)</source>
        <translation>%1 (привод), %2 (стенд)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6134"/>
        <location filename="../mainwindow.cpp" line="6144"/>
        <source>Searching...</source>
        <translation>Поиск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6280"/>
        <source>Connect an actuator to write k_t into it.</source>
        <translation>Подключите привод, чтобы записать в него k_t.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6282"/>
        <source>This test has no mean torque constant.</source>
        <translation>У этой проверки нет средней моментной постоянной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6284"/>
        <source>The mean torque constant of this test is not positive: check the sign of the torque scale in Preferences.</source>
        <translation>Средняя моментная постоянная этой проверки не положительна: проверьте знак масштаба момента в «Параметрах».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6315"/>
        <source>Waiting for the actuator.</source>
        <translation>Ожидание привода.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6334"/>
        <source>The test starts once the actuator is ready.</source>
        <translation>Проверка начнётся, как только привод будет готов.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6339"/>
        <source>Not connected: Run Test connects to the actuator first.</source>
        <translation>Привод не подключён: нажав на кнопку «Пуск» сначала произойдет подключение к приводу.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6347"/>
        <source>Another test is running.</source>
        <translation>Выполняется другая проверка.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6349"/>
        <source>The previous test is still being saved.</source>
        <translation>Предыдущая проверка ещё сохраняется.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6340"/>
        <location filename="../mainwindow.cpp" line="6351"/>
        <source>Correct the conditions marked in red.</source>
        <translation>Исправьте условия, отмеченные красным.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6377"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Отработка траектории». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6386"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «АФЧХ». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6395"/>
        <source>A Bandwidth test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Полоса пропускания». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6404"/>
        <source>A Get k_t test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Получение k_t». Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6413"/>
        <source>A Performance test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Производительность». Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6427"/>
        <source>Stopping the test before closing...</source>
        <translation>Остановка проверки перед закрытием...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6428"/>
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
        <location filename="../control/performance_session.cpp" line="46"/>
        <source>The testbench board stopped answering, so the brake can be neither set nor released.</source>
        <translation>Плата стенда перестала отвечать, поэтому тормоз нельзя ни задать, ни отпустить.</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="49"/>
        <source>The torque sensor stopped sending, and the test cannot measure without it.</source>
        <translation>Датчик момента перестал передавать данные, а без него проверка невозможна.</translation>
    </message>
    <message>
        <location filename="../control/performance_session.cpp" line="78"/>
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
        <location filename="../ui/preferences_dialog.ui" line="781"/>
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
        <location filename="../ui/preferences_dialog.ui" line="973"/>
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
        <location filename="../ui/preferences_dialog.cpp" line="306"/>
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
        <source>Brake current offset:</source>
        <translation>Смещение тока тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="617"/>
        <location filename="../ui/preferences_dialog.ui" line="675"/>
        <location filename="../ui/preferences_dialog.ui" line="924"/>
        <source> A</source>
        <translation> А</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="632"/>
        <location filename="../ui/preferences_dialog.ui" line="661"/>
        <source>The brake current is sent to the brake regulator as (current + offset) / divisor. Releasing the brake always sends 0.</source>
        <translation>Ток тормоза отправляется на стабилизатор тока как (ток + смещение) / делитель. При снятии тормоза всегда отправляется 0.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="639"/>
        <source>Brake current divisor:</source>
        <translation>Делитель тока тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="668"/>
        <source>Maximum brake current:</source>
        <translation>Максимальный ток тормоза:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="693"/>
        <source>The highest brake current that can be entered on the Live Test panel.</source>
        <translation>Наибольший ток тормоза, который можно ввести в разделе «Ручной режим».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="716"/>
        <source>Storage</source>
        <translation>Хранение</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="733"/>
        <source>recent_tests folder:</source>
        <translation>Папка recent_tests:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="745"/>
        <source>Default location</source>
        <translation>Расположение по умолчанию</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="752"/>
        <source>Browse...</source>
        <translation>Обзор...</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="761"/>
        <source>Ask for confirmation before deleting a test</source>
        <translation>Запрашивать подтверждение перед удалением проверки</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="768"/>
        <source>Test data logging rate:</source>
        <translation>Частота записи данных проверки:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="784"/>
        <source>How often test data is written to the result files. 1000 Hz keeps every sample.</source>
        <translation>Как часто данные проверки пишутся в файлы результатов. При 1000 Гц сохраняется каждый отсчёт.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="807"/>
        <source>Safety</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="824"/>
        <source>Maximum stator temperature:</source>
        <translation>Максимальная температура статора:</translation>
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
        <translation>Идущая проверка прерывается, если температура двигателя превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="853"/>
        <source>Maximum MCU temperature:</source>
        <translation>Максимальная температура MCU:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="875"/>
        <source>A running test is aborted when the controller temperature exceeds this value.</source>
        <translation>Идущая проверка прерывается, если температура контроллера превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="882"/>
        <source>Long test warning:</source>
        <translation>Предупреждение о долгой проверке:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="895"/>
        <source> min</source>
        <translation> мин</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="898"/>
        <source>Bandwidth asks for confirmation when its estimated duration exceeds this.</source>
        <translation>Проверка «Полоса пропускания» запрашивает подтверждение, если расчётная длительность превышает это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="905"/>
        <source>Stall maximum current:</source>
        <translation>Макс. ток стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="927"/>
        <source>The Stall stage of Performance raises the current up to this value, or to the actuator&apos;s max_i when that is lower.</source>
        <translation>На этапе «Стопор» проверки «Производительность» ток растёт до этого значения или до max_i привода, если он меньше.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="934"/>
        <source>Stall steps:</source>
        <translation>Ступеней стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="947"/>
        <source>The number of equal current steps of the Stall stage.</source>
        <translation>Число равных ступеней тока на этапе «Стопор».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="954"/>
        <source>Stall step duration:</source>
        <translation>Длительность ступени стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="976"/>
        <source>How long each current step of the Stall stage is held.</source>
        <translation>Сколько удерживается каждая ступень тока на этапе «Стопор».</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="983"/>
        <source>Stall position tolerance:</source>
        <translation>Допуск положения при стопорении:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1002"/>
        <source> rad</source>
        <translation> рад</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1005"/>
        <source>The Stall stage is stopped when the shaft moves further than this from where the stage began: it is not locked. Backlash and the twist of the coupling must stay inside it.</source>
        <translation>Этап «Стопор» прерывается, если вал сместился от начального положения больше чем на это значение: значит, он не зафиксирован. Люфт и закручивание муфты должны укладываться в этот допуск.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1012"/>
        <source>Switch the actuator on and off with is_on</source>
        <translation>Включать и выключать привод через is_on</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1015"/>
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
        <location filename="../ui/preferences_dialog.cpp" line="254"/>
        <source>Not selected</source>
        <translation>Не выбран</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="262"/>
        <source>%1 (down)</source>
        <translation>%1 (выключен)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="271"/>
        <source>%1 (not found)</source>
        <translation>%1 (не найден)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="273"/>
        <source>This interface is not present in the system right now.</source>
        <translation>Сейчас этого интерфейса нет в системе.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="284"/>
        <source>Select the recent_tests folder</source>
        <translation>Выберите папку recent_tests</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="292"/>
        <source>System</source>
        <translation>Системный</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="294"/>
        <source>Disconnect to change.</source>
        <translation>Отключитесь, чтобы изменить.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="312"/>
        <source>No CAN interface has been used yet.</source>
        <translation>CAN-интерфейс ещё не использовался.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="314"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>Последнее подключение: %1, Node ID %2.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="317"/>
        <source>Last used: %1.</source>
        <translation>Последнее подключение: %1.</translation>
    </message>
</context>
<context>
    <name>RegisterTestSession</name>
    <message>
        <location filename="../control/register_test_session.cpp" line="138"/>
        <source>Reading the actuator registers...</source>
        <translation>Чтение регистров привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="182"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="211"/>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation>После перезапуска привод не сохранил записанные значения: %1.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="236"/>
        <source>Writing %1...</source>
        <translation>Запись %1...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="252"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="274"/>
        <source>Waiting for the actuator...</source>
        <translation>Ожидание привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="298"/>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод перестал отвечать после записи регистров; ожидание перезапуска...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="312"/>
        <source>The actuator is back; checking the registers...</source>
        <translation>Привод снова на связи; проверка регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="321"/>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation>Привод не вернулся на связь в течение %1 с после записи регистров.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="370"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="388"/>
        <source>Restoring the registers...</source>
        <translation>Восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="412"/>
        <source>Restoring the registers again...</source>
        <translation>Повторное восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="426"/>
        <source>%1

Values before the test: %2.</source>
        <translation>%1

Значения до проверки: %2.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="473"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="476"/>
        <source>The original registers were sent but not confirmed.</source>
        <translation>Исходные значения регистров отправлены, но привод не подтвердил запись.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="502"/>
        <source>Could not write the registers: %1</source>
        <translation>Не удалось записать регистры: %1</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="516"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/register_test_session.cpp" line="545"/>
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
        <location filename="../ui/result_plot_controller.cpp" line="674"/>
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
        <location filename="../ui/result_plot_controller.cpp" line="717"/>
        <source>There is nothing to save.</source>
        <translation>Сохранять нечего.</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="724"/>
        <location filename="../ui/result_plot_controller.cpp" line="789"/>
        <location filename="../ui/result_plot_controller.cpp" line="1088"/>
        <location filename="../ui/result_plot_controller.cpp" line="1104"/>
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
        <location filename="../ui/results_card_controller.cpp" line="293"/>
        <source>This test has no %1 data.</source>
        <translation>В этой проверке нет данных: %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="294"/>
        <source>This test has no data for %1.</source>
        <translation>В этой проверке нет данных для графика %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="393"/>
        <source>The recording of this test is not loaded.</source>
        <translation>Запись этой проверки не загружена.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="402"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="424"/>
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
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="147"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="22"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="148"/>
        <source>Browse</source>
        <translation>Обзор</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="33"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="149"/>
        <source>Light</source>
        <translation>Светлая</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="38"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="150"/>
        <source>Dark</source>
        <translation>Тёмная</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="47"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="152"/>
        <source>PNG</source>
        <translation>PNG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="52"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="153"/>
        <source>JPG</source>
        <translation>JPG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="57"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="154"/>
        <source>SVG</source>
        <translation>SVG</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="62"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="155"/>
        <source>CSV</source>
        <translation>CSV</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="71"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="157"/>
        <source>Current Plot</source>
        <translation>Текущий график</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="76"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="158"/>
        <source>All Plots</source>
        <translation>Все графики</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="84"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="160"/>
        <source>Theme</source>
        <translation>Тема</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="91"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="161"/>
        <source>Saving Data</source>
        <translation>Что сохранять</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="98"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="162"/>
        <source>Save as</source>
        <translation>Формат</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="105"/>
        <location filename="../savefiledialog.cpp" line="130"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="163"/>
        <source>Address</source>
        <translation>Путь</translation>
    </message>
    <message>
        <location filename="../savefiledialog.ui" line="112"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_savefiledialog.h" line="164"/>
        <source>DPI</source>
        <translation>DPI</translation>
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
        <location filename="../ui/signal_preview.cpp" line="45"/>
        <location filename="../ui/signal_preview.cpp" line="82"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="111"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="113"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="115"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="122"/>
        <source>f, Hz</source>
        <translation>f, Гц</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="127"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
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
        <location filename="../ui/freq_resp_view.cpp" line="149"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="135"/>
        <source>Phase, %1</source>
        <translation>Фазовый сдвиг, %1</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="170"/>
        <source>Phase</source>
        <translation>Фазовый сдвиг</translation>
    </message>
</context>
<context>
    <name>get_kt_view</name>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="35"/>
        <source>CW</source>
        <translation>по часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="40"/>
        <source>CCW</source>
        <translation>против часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="45"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="102"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="127"/>
        <source>Torque vs Current</source>
        <translation>Момент от тока</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="129"/>
        <source>k_t vs Current</source>
        <translation>k_t от тока</translation>
    </message>
    <message>
        <source>Torque Deviation</source>
        <translation type="vanished">Отклонение момента</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="148"/>
        <source>Step %1 (%2 A)</source>
        <translation>Шаг %1 (%2 А)</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="183"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="200"/>
        <source>k_t %1 I</source>
        <translation>k_t %1 I</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="263"/>
        <source>k_t, N%1m/A</source>
        <translation>k_t, Н%1м/А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="289"/>
        <source>Current set-point, A</source>
        <translation>Задание тока, А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="296"/>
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
        <source>Node ID</source>
        <translation>ID узла</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="26"/>
        <source>Gear ratio</source>
        <translation>Передаточное отношение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="27"/>
        <source>Torque constant before the test</source>
        <translation>Моментная постоянная до проверки</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="30"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="31"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="32"/>
        <source>First frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="33"/>
        <source>Last frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="34"/>
        <source>Frequency step</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="35"/>
        <source>First current</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="36"/>
        <source>Last current</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="37"/>
        <source>Current step</source>
        <translation>Шаг тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="38"/>
        <source>First brake current</source>
        <translation>Начальный ток тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="40"/>
        <source>Last brake current</source>
        <translation>Конечный ток тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="42"/>
        <source>Brake current step</source>
        <translation>Шаг тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="44"/>
        <source>Reference velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="46"/>
        <source>No-load stage</source>
        <translation>Этап холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="47"/>
        <source>Loaded stage</source>
        <translation>Этап под нагрузкой</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="48"/>
        <source>Stall stage</source>
        <translation>Этап стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="49"/>
        <source>Brake current offset</source>
        <translation>Смещение тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="51"/>
        <source>Brake current divisor</source>
        <translation>Делитель тока тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="53"/>
        <source>Stall max current</source>
        <translation>Макс. ток стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="55"/>
        <source>Stall steps</source>
        <translation>Шагов стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="56"/>
        <source>Stall hold time</source>
        <translation>Время удержания при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="58"/>
        <source>Stall position tolerance</source>
        <translation>Допуск положения при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="61"/>
        <source>Stall velocity tolerance</source>
        <translation>Допуск скорости при стопорении</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="62"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="63"/>
        <source>Reference value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="64"/>
        <source>Trajectory form</source>
        <translation>Форма траектории</translation>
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
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="69"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="70"/>
        <source>Kp step</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="71"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="72"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="73"/>
        <source>Kd step</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="75"/>
        <source>Current loop Kp</source>
        <translation>Kp контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="76"/>
        <source>Current loop Kd</source>
        <translation>Kd контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="77"/>
        <source>Current loop Ki</source>
        <translation>Ki контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="78"/>
        <source>Torque constant</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="79"/>
        <location filename="../ui/metric_names.cpp" line="85"/>
        <source>Torque constant (CW)</source>
        <translation>Моментная постоянная (по часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="81"/>
        <location filename="../ui/metric_names.cpp" line="87"/>
        <source>Torque constant (CCW)</source>
        <translation>Моментная постоянная (против часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="83"/>
        <location filename="../ui/metric_names.cpp" line="89"/>
        <source>Torque constant (mean)</source>
        <translation>Моментная постоянная (среднее)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="91"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="92"/>
        <source>Resonant peak</source>
        <translation>Резонансный пик</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="93"/>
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
        <location filename="../ui/metric_names.cpp" line="95"/>
        <source>Best Kp</source>
        <translation>Лучший Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="96"/>
        <source>Best Kd</source>
        <translation>Лучший Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="97"/>
        <source>Best bandwidth</source>
        <translation>Наибольшая полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="98"/>
        <source>Overshoot</source>
        <translation>Перерегулирование</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="99"/>
        <source>Rise time</source>
        <translation>Время нарастания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="100"/>
        <source>Settling time</source>
        <translation>Время регулирования</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="101"/>
        <source>Steady-state value</source>
        <translation>Установившееся значение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="103"/>
        <source>Steady-state error</source>
        <translation>Установившаяся ошибка</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="105"/>
        <source>Peak</source>
        <translation>Максимум</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="106"/>
        <source>Peak time</source>
        <translation>Время достижения максимума</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="107"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="108"/>
        <source>Phase lag</source>
        <translation>Фазовый сдвиг</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="109"/>
        <source>Time lag</source>
        <translation>Запаздывание</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="111"/>
        <source>Velocity error</source>
        <translation>Ошибка по скорости</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="113"/>
        <location filename="../ui/metric_names.cpp" line="115"/>
        <source>No-load speed</source>
        <translation>Скорость холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="117"/>
        <source>No-load current</source>
        <translation>Ток холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="118"/>
        <source>Rated speed</source>
        <translation>Номинальная скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="119"/>
        <source>Rated torque</source>
        <translation>Номинальный момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="120"/>
        <source>Rated current</source>
        <translation>Номинальный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="121"/>
        <source>Rated power</source>
        <translation>Номинальная мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="122"/>
        <source>Max efficiency</source>
        <translation>Максимальный КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="123"/>
        <source>Torque at max efficiency</source>
        <translation>Момент при макс. КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="125"/>
        <source>Torque at max power</source>
        <translation>Момент при макс. мощности</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="127"/>
        <source>Max tested torque</source>
        <translation>Макс. испытанный момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="129"/>
        <source>Max tested current</source>
        <translation>Макс. испытанный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="131"/>
        <location filename="../ui/metric_names.cpp" line="133"/>
        <source>Max mechanical power</source>
        <translation>Максимальная механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="134"/>
        <source>Stall torque</source>
        <translation>Момент стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="135"/>
        <source>Stall current</source>
        <translation>Ток стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="136"/>
        <source>Efficiency</source>
        <translation>КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="137"/>
        <source>Heat losses</source>
        <translation>Тепловые потери</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="138"/>
        <source>Mechanical power</source>
        <translation>Механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="139"/>
        <source>Electric power</source>
        <translation>Электрическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="140"/>
        <location filename="../ui/metric_names.cpp" line="307"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="141"/>
        <location filename="../ui/metric_names.cpp" line="305"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="142"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="143"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="144"/>
        <source>Interrupted</source>
        <translation>Прервана</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="301"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="303"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="325"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="327"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="329"/>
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
        <location filename="../ui/traj_resp_view.cpp" line="67"/>
        <location filename="../ui/traj_resp_view.cpp" line="356"/>
        <source>Current</source>
        <translation>Ток</translation>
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
        <location filename="../ui/traj_resp_view.cpp" line="358"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="362"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="364"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="369"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="371"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="400"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="411"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="429"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="466"/>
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
        <location filename="../ui/metric_names.cpp" line="267"/>
        <location filename="../ui/spinbox_setup.cpp" line="78"/>
        <source>N%1m</source>
        <translation>Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="269"/>
        <source>N%1m/A</source>
        <translation>Н%1м/А</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="271"/>
        <source>A</source>
        <translation>А</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="273"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="275"/>
        <source>W</source>
        <translation>Вт</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="277"/>
        <source>s</source>
        <translation>с</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="279"/>
        <source>Hz</source>
        <translation>Гц</translation>
    </message>
</context>
</TS>
