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
        <location filename="../ui/config_manager.cpp" line="390"/>
        <location filename="../ui/config_manager.cpp" line="529"/>
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="541"/>
        <source>Settings loaded.</source>
        <translation>Настройки загружены.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="543"/>
        <source>No settings file found; defaults are in use.</source>
        <translation>Файл настроек не найден, используются значения по умолчанию.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="546"/>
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
        <location filename="../mainwindow.ui" line="45"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4752"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4754"/>
        <source>VBDrive Analyzer</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="55"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4755"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="72"/>
        <location filename="../mainwindow.ui" line="6345"/>
        <location filename="../mainwindow.cpp" line="5054"/>
        <location filename="../mainwindow.cpp" line="5888"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4756"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5136"/>
        <source>Connect</source>
        <translation>Подключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="93"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4757"/>
        <source>Node ID:</source>
        <translation type="unfinished">Node ID:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4764"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Select test</source>
        <translation type="vanished">Выберите проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="315"/>
        <location filename="../mainwindow.cpp" line="623"/>
        <location filename="../mainwindow.cpp" line="1416"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4768"/>
        <source>Live Test</source>
        <translation>Живой тест</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="320"/>
        <location filename="../mainwindow.ui" line="378"/>
        <location filename="../mainwindow.ui" line="4163"/>
        <location filename="../mainwindow.cpp" line="3098"/>
        <location filename="../mainwindow.cpp" line="3227"/>
        <location filename="../mainwindow.cpp" line="3244"/>
        <location filename="../mainwindow.cpp" line="3250"/>
        <location filename="../mainwindow.cpp" line="3298"/>
        <location filename="../mainwindow.cpp" line="6085"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4769"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4778"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5006"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="325"/>
        <location filename="../mainwindow.ui" line="383"/>
        <location filename="../mainwindow.ui" line="4698"/>
        <location filename="../mainwindow.cpp" line="3526"/>
        <location filename="../mainwindow.cpp" line="3624"/>
        <location filename="../mainwindow.cpp" line="3784"/>
        <location filename="../mainwindow.cpp" line="3801"/>
        <location filename="../mainwindow.cpp" line="3807"/>
        <location filename="../mainwindow.cpp" line="3904"/>
        <location filename="../mainwindow.cpp" line="6094"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4770"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4779"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5041"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="330"/>
        <location filename="../mainwindow.ui" line="388"/>
        <location filename="../mainwindow.ui" line="5284"/>
        <location filename="../mainwindow.cpp" line="2708"/>
        <location filename="../mainwindow.cpp" line="2823"/>
        <location filename="../mainwindow.cpp" line="2840"/>
        <location filename="../mainwindow.cpp" line="2910"/>
        <location filename="../mainwindow.cpp" line="6076"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4771"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4780"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5082"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="335"/>
        <location filename="../mainwindow.ui" line="393"/>
        <location filename="../mainwindow.ui" line="949"/>
        <location filename="../mainwindow.ui" line="1619"/>
        <location filename="../mainwindow.cpp" line="2274"/>
        <location filename="../mainwindow.cpp" line="2367"/>
        <location filename="../mainwindow.cpp" line="2383"/>
        <location filename="../mainwindow.cpp" line="2439"/>
        <location filename="../mainwindow.cpp" line="6067"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4772"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4781"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4819"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4849"/>
        <source>Frequency Response</source>
        <translation>Частотная характеристика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="340"/>
        <location filename="../mainwindow.ui" line="398"/>
        <location filename="../mainwindow.ui" line="2349"/>
        <location filename="../mainwindow.cpp" line="1774"/>
        <location filename="../mainwindow.cpp" line="1778"/>
        <location filename="../mainwindow.cpp" line="1982"/>
        <location filename="../mainwindow.cpp" line="1998"/>
        <location filename="../mainwindow.cpp" line="2005"/>
        <location filename="../mainwindow.cpp" line="2011"/>
        <location filename="../mainwindow.cpp" line="2062"/>
        <location filename="../mainwindow.cpp" line="6058"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4773"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4782"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4894"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="348"/>
        <location filename="../mainwindow.ui" line="1603"/>
        <location filename="../mainwindow.ui" line="2333"/>
        <location filename="../mainwindow.ui" line="4147"/>
        <location filename="../mainwindow.ui" line="4682"/>
        <location filename="../mainwindow.ui" line="5268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4775"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4848"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4893"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5005"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5040"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5081"/>
        <source>NEW TEST</source>
        <translation>НОВАЯ ПРОВЕРКА</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="367"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4777"/>
        <source>RECENT RESULTS</source>
        <translation>ПОСЛЕДНИЕ РЕЗУЛЬТАТЫ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="407"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4786"/>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="412"/>
        <location filename="../mainwindow.ui" line="546"/>
        <location filename="../mainwindow.ui" line="1044"/>
        <location filename="../mainwindow.ui" line="1213"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4785"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4795"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4824"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4830"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="566"/>
        <location filename="../mainwindow.ui" line="1070"/>
        <location filename="../mainwindow.ui" line="1233"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4796"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4825"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4831"/>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4789"/>
        <source>Step Response</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="115"/>
        <location filename="../mainwindow.ui" line="506"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4758"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4793"/>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="526"/>
        <location filename="../mainwindow.ui" line="1865"/>
        <location filename="../mainwindow.ui" line="2478"/>
        <location filename="../mainwindow.ui" line="4244"/>
        <location filename="../mainwindow.ui" line="4799"/>
        <location filename="../mainwindow.ui" line="5515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4794"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4864"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4902"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5010"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5047"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5094"/>
        <source>Test Name</source>
        <translation>Имя проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="586"/>
        <location filename="../mainwindow.ui" line="1100"/>
        <location filename="../mainwindow.ui" line="1263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4797"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4826"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4832"/>
        <source>Comment:</source>
        <translation>Комментарий:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="593"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4798"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="626"/>
        <location filename="../mainwindow.ui" line="1321"/>
        <location filename="../mainwindow.ui" line="1635"/>
        <location filename="../mainwindow.ui" line="2365"/>
        <location filename="../mainwindow.ui" line="4179"/>
        <location filename="../mainwindow.ui" line="4714"/>
        <location filename="../mainwindow.ui" line="5300"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4800"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4834"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4850"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4895"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5007"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5042"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5083"/>
        <source>Conditions</source>
        <translation>Условия</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2522"/>
        <location filename="../mainwindow.ui" line="3489"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4906"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4960"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2564"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4909"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="670"/>
        <location filename="../mainwindow.ui" line="1355"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4801"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4835"/>
        <source>Numerical Results</source>
        <translation>Численные результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="701"/>
        <location filename="../mainwindow.ui" line="1398"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4803"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4836"/>
        <source>Plot Type:</source>
        <translation>Тип графика:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="724"/>
        <location filename="../mainwindow.ui" line="1434"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4804"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4837"/>
        <source>Data:</source>
        <translation>Данные:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1729"/>
        <location filename="../mainwindow.ui" line="2264"/>
        <location filename="../mainwindow.ui" line="2640"/>
        <location filename="../mainwindow.ui" line="3057"/>
        <location filename="../mainwindow.ui" line="3251"/>
        <location filename="../mainwindow.ui" line="3594"/>
        <location filename="../mainwindow.ui" line="3953"/>
        <location filename="../mainwindow.ui" line="4571"/>
        <location filename="../mainwindow.ui" line="5162"/>
        <location filename="../mainwindow.ui" line="5531"/>
        <location filename="../mainwindow.ui" line="6141"/>
        <location filename="../mainwindow.cpp" line="204"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4856"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4888"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4914"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4938"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4949"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4965"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4984"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5033"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5075"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5096"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5131"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1749"/>
        <location filename="../mainwindow.ui" line="2269"/>
        <location filename="../mainwindow.ui" line="2650"/>
        <location filename="../mainwindow.ui" line="3062"/>
        <location filename="../mainwindow.ui" line="3284"/>
        <location filename="../mainwindow.ui" line="3607"/>
        <location filename="../mainwindow.ui" line="3958"/>
        <location filename="../mainwindow.ui" line="4576"/>
        <location filename="../mainwindow.ui" line="5167"/>
        <location filename="../mainwindow.ui" line="5551"/>
        <location filename="../mainwindow.ui" line="6146"/>
        <location filename="../mainwindow.cpp" line="206"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4858"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4889"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4915"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4939"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4951"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4966"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4985"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5034"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5076"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5098"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5132"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1759"/>
        <location filename="../mainwindow.ui" line="2274"/>
        <location filename="../mainwindow.ui" line="2660"/>
        <location filename="../mainwindow.ui" line="3067"/>
        <location filename="../mainwindow.ui" line="3317"/>
        <location filename="../mainwindow.ui" line="3617"/>
        <location filename="../mainwindow.ui" line="3963"/>
        <location filename="../mainwindow.ui" line="4581"/>
        <location filename="../mainwindow.ui" line="5172"/>
        <location filename="../mainwindow.ui" line="6151"/>
        <location filename="../mainwindow.cpp" line="208"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4859"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4890"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4916"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4940"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4953"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4967"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4986"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5035"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5077"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5133"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">Температура</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="149"/>
        <location filename="../mainwindow.cpp" line="218"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4759"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="867"/>
        <location filename="../mainwindow.cpp" line="4452"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4813"/>
        <source>Run Again</source>
        <translation>Повторить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="874"/>
        <location filename="../mainwindow.cpp" line="4799"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4814"/>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="881"/>
        <location filename="../mainwindow.ui" line="1464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4815"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4838"/>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="901"/>
        <location filename="../mainwindow.cpp" line="4703"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4816"/>
        <source>Write k_t</source>
        <translation>Записать k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1014"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4823"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1113"/>
        <location filename="../mainwindow.ui" line="1276"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4827"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4833"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1150"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4828"/>
        <source>VS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1183"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4829"/>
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
        <location filename="../mainwindow.ui" line="1662"/>
        <location filename="../mainwindow.ui" line="1681"/>
        <location filename="../mainwindow.ui" line="1811"/>
        <location filename="../mainwindow.ui" line="2422"/>
        <location filename="../mainwindow.ui" line="3496"/>
        <location filename="../mainwindow.ui" line="5389"/>
        <location filename="../mainwindow.ui" line="5464"/>
        <location filename="../mainwindow.ui" line="5672"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4851"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4852"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4862"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4898"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4961"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5086"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5091"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5105"/>
        <source> Hz</source>
        <translation type="unfinished"> Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1706"/>
        <location filename="../mainwindow.ui" line="2485"/>
        <location filename="../mainwindow.ui" line="3456"/>
        <location filename="../mainwindow.ui" line="5659"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4853"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4903"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4958"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5104"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1713"/>
        <location filename="../mainwindow.ui" line="2471"/>
        <location filename="../mainwindow.ui" line="4324"/>
        <location filename="../mainwindow.ui" line="4881"/>
        <location filename="../mainwindow.ui" line="5359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4854"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4901"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5015"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5053"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5084"/>
        <source>Comment</source>
        <translation>Комментарий</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1720"/>
        <location filename="../mainwindow.ui" line="2632"/>
        <location filename="../mainwindow.ui" line="5522"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4855"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4913"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5095"/>
        <source>Reference Value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1739"/>
        <location filename="../mainwindow.ui" line="5541"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4857"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5097"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1791"/>
        <location filename="../mainwindow.ui" line="2415"/>
        <location filename="../mainwindow.ui" line="3350"/>
        <location filename="../mainwindow.ui" line="3522"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4860"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4897"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4955"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4962"/>
        <source>Kp</source>
        <translation type="unfinished">Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1804"/>
        <location filename="../mainwindow.ui" line="2492"/>
        <location filename="../mainwindow.ui" line="3380"/>
        <location filename="../mainwindow.ui" line="3552"/>
        <location filename="../mainwindow.ui" line="4874"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4861"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4904"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4956"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4963"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5052"/>
        <source>Kd</source>
        <translation type="unfinished">Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1846"/>
        <location filename="../mainwindow.ui" line="2613"/>
        <location filename="../mainwindow.ui" line="3258"/>
        <location filename="../mainwindow.ui" line="3463"/>
        <location filename="../mainwindow.ui" line="5489"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4863"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4912"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4950"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4959"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5092"/>
        <source> rad</source>
        <translation type="unfinished"> rad</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1894"/>
        <location filename="../mainwindow.ui" line="5623"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4865"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5102"/>
        <source>First Frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1907"/>
        <location filename="../mainwindow.ui" line="3143"/>
        <location filename="../mainwindow.ui" line="4257"/>
        <location filename="../mainwindow.ui" line="4741"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4866"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4944"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5011"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5043"/>
        <source>Step</source>
        <translation>Ступенька</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1920"/>
        <location filename="../mainwindow.ui" line="5376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4867"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5085"/>
        <source>Last Frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2071"/>
        <location filename="../mainwindow.ui" line="2881"/>
        <location filename="../mainwindow.ui" line="4378"/>
        <location filename="../mainwindow.ui" line="4969"/>
        <location filename="../mainwindow.ui" line="5883"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4872"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4924"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5017"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5059"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5111"/>
        <source>Running Test...</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2111"/>
        <location filename="../mainwindow.ui" line="5921"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4873"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5112"/>
        <source>Current Frequency:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2118"/>
        <location filename="../mainwindow.ui" line="4425"/>
        <location filename="../mainwindow.ui" line="5016"/>
        <location filename="../mainwindow.ui" line="5928"/>
        <location filename="../mainwindow.ui" line="5959"/>
        <location filename="../mainwindow.ui" line="5983"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4874"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5019"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5061"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5113"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5116"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5118"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2128"/>
        <location filename="../mainwindow.ui" line="5938"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4875"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5114"/>
        <source>Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2142"/>
        <location filename="../mainwindow.ui" line="2972"/>
        <location filename="../mainwindow.ui" line="4449"/>
        <location filename="../mainwindow.ui" line="5040"/>
        <location filename="../mainwindow.ui" line="6033"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4877"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4931"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5022"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5064"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5122"/>
        <source>Position:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2149"/>
        <location filename="../mainwindow.ui" line="2941"/>
        <location filename="../mainwindow.ui" line="4456"/>
        <location filename="../mainwindow.ui" line="5047"/>
        <location filename="../mainwindow.ui" line="6081"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4878"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4927"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5023"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5065"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5128"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2159"/>
        <location filename="../mainwindow.ui" line="2965"/>
        <location filename="../mainwindow.ui" line="4466"/>
        <location filename="../mainwindow.ui" line="5057"/>
        <location filename="../mainwindow.ui" line="6040"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4879"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4930"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5024"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5066"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5123"/>
        <source>rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2166"/>
        <location filename="../mainwindow.ui" line="2979"/>
        <location filename="../mainwindow.ui" line="4473"/>
        <location filename="../mainwindow.ui" line="5064"/>
        <location filename="../mainwindow.ui" line="6026"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4880"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4932"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5025"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5067"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5121"/>
        <source>Velocity:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2173"/>
        <location filename="../mainwindow.ui" line="2921"/>
        <location filename="../mainwindow.ui" line="4480"/>
        <location filename="../mainwindow.ui" line="5071"/>
        <location filename="../mainwindow.ui" line="6047"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4881"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4925"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5026"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5068"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5124"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2183"/>
        <location filename="../mainwindow.ui" line="2951"/>
        <location filename="../mainwindow.ui" line="4490"/>
        <location filename="../mainwindow.ui" line="5081"/>
        <location filename="../mainwindow.ui" line="6019"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4882"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4928"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5027"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5069"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5120"/>
        <source>rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2190"/>
        <location filename="../mainwindow.ui" line="2986"/>
        <location filename="../mainwindow.ui" line="4497"/>
        <location filename="../mainwindow.ui" line="5088"/>
        <location filename="../mainwindow.ui" line="6074"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4883"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4933"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5028"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5070"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5127"/>
        <source>Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2197"/>
        <location filename="../mainwindow.ui" line="2931"/>
        <location filename="../mainwindow.ui" line="4504"/>
        <location filename="../mainwindow.ui" line="5095"/>
        <location filename="../mainwindow.ui" line="6057"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4884"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4926"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5029"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5071"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5125"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2207"/>
        <location filename="../mainwindow.ui" line="2993"/>
        <location filename="../mainwindow.ui" line="4514"/>
        <location filename="../mainwindow.ui" line="5105"/>
        <location filename="../mainwindow.ui" line="6067"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4885"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4934"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5030"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5072"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5126"/>
        <source>N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2240"/>
        <location filename="../mainwindow.ui" line="3033"/>
        <location filename="../mainwindow.ui" line="3929"/>
        <location filename="../mainwindow.ui" line="4547"/>
        <location filename="../mainwindow.ui" line="5138"/>
        <location filename="../mainwindow.ui" line="6117"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4887"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4937"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4983"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5032"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5074"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5130"/>
        <source>Live Signal</source>
        <translation>Отображаемый сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6352"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5137"/>
        <source>Open last result</source>
        <translation>Открыть последний результат</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6399"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5139"/>
        <source>TESTBENCH</source>
        <translation>СТЕНД</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6424"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5140"/>
        <source>CAN interface</source>
        <translation>CAN-интерфейс</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6438"/>
        <location filename="../mainwindow.ui" line="6466"/>
        <location filename="../mainwindow.ui" line="6494"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5141"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5143"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5145"/>
        <source>Configure…</source>
        <translation>Настроить…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6452"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5142"/>
        <source>Actuator</source>
        <translation>Привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6480"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5144"/>
        <source>Testbench</source>
        <translation>Стенд</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1957"/>
        <location filename="../mainwindow.ui" line="2767"/>
        <location filename="../mainwindow.ui" line="4641"/>
        <location filename="../mainwindow.ui" line="5227"/>
        <location filename="../mainwindow.ui" line="5769"/>
        <location filename="../mainwindow.cpp" line="2112"/>
        <location filename="../mainwindow.cpp" line="2497"/>
        <location filename="../mainwindow.cpp" line="2969"/>
        <location filename="../mainwindow.cpp" line="3348"/>
        <location filename="../mainwindow.cpp" line="3999"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4870"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4922"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5038"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5079"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5109"/>
        <source>Run Test</source>
        <translation>Запустить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4896"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="251"/>
        <location filename="../mainwindow.ui" line="2457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4762"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4899"/>
        <source>k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4761"/>
        <source>MCU Temp</source>
        <translation>Температура MCU</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="454"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4788"/>
        <source>RESULT</source>
        <translation>РЕЗУЛЬТАТ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="933"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4818"/>
        <source>COMPARE</source>
        <translation>СРАВНЕНИЕ</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1933"/>
        <location filename="../mainwindow.ui" line="2733"/>
        <location filename="../mainwindow.ui" line="5745"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4868"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4919"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5107"/>
        <source>Signal</source>
        <translation>Сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1943"/>
        <location filename="../mainwindow.ui" line="2743"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4869"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4920"/>
        <source>Position controller</source>
        <translation>Регулятор положения</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2027"/>
        <location filename="../mainwindow.ui" line="2837"/>
        <location filename="../mainwindow.ui" line="5839"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4871"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4923"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5110"/>
        <source>Preview</source>
        <translation>Предпросмотр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4900"/>
        <source>I_Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4905"/>
        <source>I_Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2529"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4907"/>
        <source>I_Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2555"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4908"/>
        <source>Trajectory Form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2574"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4910"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2584"/>
        <location filename="../mainwindow.ui" line="3176"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4911"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4947"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2714"/>
        <location filename="../mainwindow.ui" line="3750"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4918"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4974"/>
        <source> N·m/A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2753"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4921"/>
        <source>Drive registers</source>
        <translation>Регистры привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3122"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4943"/>
        <source>Trajectory</source>
        <translation>Траектория</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3156"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4945"/>
        <source>Sin</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3166"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4946"/>
        <source>Meander</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3224"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4948"/>
        <source>Step Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3291"/>
        <location filename="../mainwindow.ui" line="4751"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4952"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5044"/>
        <source> rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3324"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4954"/>
        <source> N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3432"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4957"/>
        <source>Trajectory Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2672"/>
        <location filename="../mainwindow.ui" line="3582"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4917"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4964"/>
        <source>+derivative</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3649"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4968"/>
        <source>Brake</source>
        <translation>Тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3722"/>
        <location filename="../mainwindow.cpp" line="1434"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4971"/>
        <source>Run</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3731"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4972"/>
        <source>Registers</source>
        <translation>Регистры</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3737"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4973"/>
        <source>Torque const</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3769"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4975"/>
        <source>Current Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3798"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4976"/>
        <source>Current Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3827"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4977"/>
        <source>Current Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3856"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4978"/>
        <source>Write</source>
        <translation>Записать</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3863"/>
        <location filename="../mainwindow.ui" line="3870"/>
        <location filename="../mainwindow.ui" line="3877"/>
        <location filename="../mainwindow.ui" line="3884"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4979"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4980"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4981"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4982"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3968"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4987"/>
        <source>Ext Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3973"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4988"/>
        <source>Ext Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5008"/>
        <source>First Current</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4270"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5012"/>
        <source>Last Current</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5018"/>
        <source>Set Current:</source>
        <translation>Заданный ток:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4895"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5055"/>
        <source>Stages</source>
        <translation>Этапы</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4902"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5056"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4912"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5057"/>
        <source>Loaded</source>
        <translation>Нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4922"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5058"/>
        <source>Stall</source>
        <translation>Стопорение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="183"/>
        <location filename="../mainwindow.ui" line="3978"/>
        <location filename="../mainwindow.ui" line="4586"/>
        <location filename="../mainwindow.cpp" line="216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4760"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4989"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5036"/>
        <source>Motor Temp</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4000"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4992"/>
        <source>Play/Pause Plot Data</source>
        <translation>Пауза/продолжить отрисовку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4020"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4995"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="781"/>
        <location filename="../mainwindow.ui" line="1505"/>
        <location filename="../mainwindow.ui" line="4047"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4805"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4839"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4996"/>
        <source>X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="310"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4767"/>
        <source>Select test…</source>
        <translation>Выберите проверку…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="495"/>
        <location filename="../mainwindow.ui" line="980"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4791"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4821"/>
        <source>Close</source>
        <translation>Закрыть</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="788"/>
        <location filename="../mainwindow.ui" line="809"/>
        <location filename="../mainwindow.ui" line="830"/>
        <location filename="../mainwindow.ui" line="851"/>
        <location filename="../mainwindow.ui" line="1512"/>
        <location filename="../mainwindow.ui" line="1533"/>
        <location filename="../mainwindow.ui" line="1554"/>
        <location filename="../mainwindow.ui" line="1575"/>
        <location filename="../mainwindow.ui" line="4054"/>
        <location filename="../mainwindow.ui" line="4075"/>
        <location filename="../mainwindow.ui" line="4096"/>
        <location filename="../mainwindow.ui" line="4117"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4806"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4808"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4810"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4812"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4840"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4842"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4844"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4846"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4997"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4999"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5001"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5003"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="802"/>
        <location filename="../mainwindow.ui" line="1526"/>
        <location filename="../mainwindow.ui" line="4068"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4807"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4841"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4998"/>
        <source>Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="823"/>
        <location filename="../mainwindow.ui" line="1547"/>
        <location filename="../mainwindow.ui" line="4089"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4809"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4843"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5000"/>
        <source>Dist X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="844"/>
        <location filename="../mainwindow.ui" line="1568"/>
        <location filename="../mainwindow.ui" line="4110"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4811"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4845"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5002"/>
        <source>Dist Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>First Torque</source>
        <translation type="vanished">Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3668"/>
        <location filename="../mainwindow.ui" line="4219"/>
        <location filename="../mainwindow.ui" line="4277"/>
        <location filename="../mainwindow.ui" line="4296"/>
        <location filename="../mainwindow.ui" line="4770"/>
        <location filename="../mainwindow.ui" line="4836"/>
        <location filename="../mainwindow.ui" line="4855"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4970"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5009"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5013"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5014"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5045"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5050"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5051"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Last Torque</source>
        <translation type="vanished">Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4789"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5046"/>
        <source>Last Ext Current</source>
        <translation>Конечный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4822"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5048"/>
        <source>First Ext Current</source>
        <translation>Начальный ток тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4829"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5049"/>
        <source>Ref Velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5009"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5060"/>
        <source>External Current:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4435"/>
        <location filename="../mainwindow.ui" line="5026"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5020"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5062"/>
        <source>A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5408"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5087"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5422"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5089"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5451"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5090"/>
        <source>Step Kp</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5508"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5093"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5577"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5099"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5606"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5100"/>
        <source>Step Frequency</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5613"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5101"/>
        <source>Kp sweep</source>
        <translation>Перебор Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5652"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5103"/>
        <source>Step Kd</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5735"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5106"/>
        <source>Kd sweep</source>
        <translation>Перебор Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5952"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5115"/>
        <source>Current Kp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5976"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5117"/>
        <source>Current Kd:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="6285"/>
        <location filename="../mainwindow.cpp" line="5736"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="5135"/>
        <source>No actuator connected</source>
        <translation>Привод не подключён</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="210"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="212"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3655"/>
        <location filename="../mainwindow.cpp" line="214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4969"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="626"/>
        <source>Live Test was stopped: %1</source>
        <translation>Live Test остановлен: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="630"/>
        <source>Live Test stopped</source>
        <translation>Live Test остановлен</translation>
    </message>
    <message>
        <source>Saving plots is not available yet.</source>
        <translation type="vanished">Сохранение графиков пока недоступно.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="656"/>
        <location filename="../mainwindow.cpp" line="4750"/>
        <source>No file was selected.</source>
        <translation>Файл не выбран.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="680"/>
        <location filename="../mainwindow.cpp" line="4757"/>
        <source>Saved to %1.</source>
        <translation>Сохранено в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="682"/>
        <location filename="../mainwindow.cpp" line="4735"/>
        <location filename="../mainwindow.cpp" line="4759"/>
        <source>Save plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="976"/>
        <location filename="../mainwindow.cpp" line="5966"/>
        <source>Connect an actuator to open Live Test.</source>
        <translation>Подключите привод, чтобы открыть Live Test.</translation>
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
        <location filename="../mainwindow.cpp" line="1437"/>
        <source>Starting...</source>
        <translation>Запуск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1440"/>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1443"/>
        <location filename="../mainwindow.cpp" line="2114"/>
        <location filename="../mainwindow.cpp" line="2499"/>
        <location filename="../mainwindow.cpp" line="2971"/>
        <location filename="../mainwindow.cpp" line="3350"/>
        <location filename="../mainwindow.cpp" line="4002"/>
        <source>Stopping...</source>
        <translation>Остановка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1564"/>
        <source>No changes to write.</source>
        <translation>Нет изменений для записи.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1569"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>Запись %n регистра; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1587"/>
        <source>Some registers were not written</source>
        <translation>Часть регистров не записана</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1600"/>
        <source>Registers written.</source>
        <translation>Регистры записаны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1618"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>Тормоз не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1626"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>Датчик момента DYN-200 не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1704"/>
        <location filename="../mainwindow.cpp" line="2220"/>
        <location filename="../mainwindow.cpp" line="2598"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>Амплитуда должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1706"/>
        <location filename="../mainwindow.cpp" line="2223"/>
        <location filename="../mainwindow.cpp" line="2600"/>
        <source>The frequency must be greater than zero.</source>
        <translation>Частота должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1825"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>Привод не присылает телеметрию (voltbro.foc.State), поэтому проверке нечего записывать.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1831"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>Вал вращается со скоростью %1 rad/s. Дождитесь остановки вала перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1845"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>Вал находится в положении %1 %2. Задание по положению начинается с нуля, поэтому при старте проверки привод переместит вал в ноль.

Запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1884"/>
        <source>%1 h %2 min</source>
        <translation>%1 ч %2 мин</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1885"/>
        <source>%1 min %2 s</source>
        <translation>%1 мин %2 с</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1886"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1899"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуту, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуты, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минут, заданного в Preferences.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1903"/>
        <source>Start the test?</source>
        <translation>Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1904"/>
        <location filename="../mainwindow.cpp" line="3658"/>
        <source>Continue</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1916"/>
        <location filename="../mainwindow.cpp" line="2309"/>
        <location filename="../mainwindow.cpp" line="2745"/>
        <location filename="../mainwindow.cpp" line="3155"/>
        <location filename="../mainwindow.cpp" line="3711"/>
        <source>Preparing...</source>
        <translation>Подготовка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1919"/>
        <location filename="../mainwindow.cpp" line="2312"/>
        <location filename="../mainwindow.cpp" line="2748"/>
        <location filename="../mainwindow.cpp" line="3158"/>
        <location filename="../mainwindow.cpp" line="3714"/>
        <source>Finishing...</source>
        <translation>Завершение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1966"/>
        <source>Running: period %1/%2</source>
        <translation>Выполняется: период %1/%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1975"/>
        <location filename="../mainwindow.cpp" line="2360"/>
        <location filename="../mainwindow.cpp" line="2816"/>
        <location filename="../mainwindow.cpp" line="3220"/>
        <source>Cancelled.</source>
        <translation>Отменено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1978"/>
        <location filename="../mainwindow.cpp" line="2363"/>
        <location filename="../mainwindow.cpp" line="2819"/>
        <location filename="../mainwindow.cpp" line="3223"/>
        <source>The test did not start.</source>
        <translation>Проверка не запустилась.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1983"/>
        <location filename="../mainwindow.cpp" line="2368"/>
        <location filename="../mainwindow.cpp" line="2823"/>
        <location filename="../mainwindow.cpp" line="3227"/>
        <source>The test did not start: %1</source>
        <translation>Проверка не запустилась: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1999"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>Исходные значения kt, kp, ki и kd, возможно, не были восстановлены: %1

Проверьте их на панели Live Test.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2015"/>
        <location filename="../mainwindow.cpp" line="2388"/>
        <location filename="../mainwindow.cpp" line="2847"/>
        <location filename="../mainwindow.cpp" line="3255"/>
        <location filename="../mainwindow.cpp" line="3853"/>
        <source>Stopped.</source>
        <translation>Остановлено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2016"/>
        <location filename="../mainwindow.cpp" line="2389"/>
        <location filename="../mainwindow.cpp" line="2848"/>
        <location filename="../mainwindow.cpp" line="3256"/>
        <location filename="../mainwindow.cpp" line="3853"/>
        <source>Stopped: %1</source>
        <translation>Остановлено: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2020"/>
        <source>Trajectory Response stopped</source>
        <translation>Отработка траектории остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1861"/>
        <source>The test was stopped before the end.</source>
        <translation>Проверка остановлена до завершения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1779"/>
        <source>The torque sensor is not connected, so the torque_dyno column will be empty.

%1

Start the test anyway?</source>
        <translation>Датчик момента не подключён, поэтому колонка torque_dyno будет пустой.

%1

Всё равно запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1862"/>
        <source>The test was stopped: %1</source>
        <translation>Проверка остановлена: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1863"/>
        <source>Save the data collected so far?</source>
        <translation>Сохранить уже собранные данные?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2021"/>
        <location filename="../mainwindow.cpp" line="2394"/>
        <location filename="../mainwindow.cpp" line="2852"/>
        <location filename="../mainwindow.cpp" line="3260"/>
        <location filename="../mainwindow.cpp" line="3857"/>
        <source>Stopped; the data were discarded.</source>
        <translation>Остановлено, данные не сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2040"/>
        <location filename="../mainwindow.cpp" line="2411"/>
        <location filename="../mainwindow.cpp" line="2866"/>
        <location filename="../mainwindow.cpp" line="3278"/>
        <location filename="../mainwindow.cpp" line="3872"/>
        <source>Calculating...</source>
        <translation>Расчёт...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2048"/>
        <location filename="../mainwindow.cpp" line="2424"/>
        <location filename="../mainwindow.cpp" line="2890"/>
        <location filename="../mainwindow.cpp" line="3284"/>
        <location filename="../mainwindow.cpp" line="3879"/>
        <source>Saving...</source>
        <translation>Сохранение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2061"/>
        <location filename="../mainwindow.cpp" line="2438"/>
        <location filename="../mainwindow.cpp" line="2909"/>
        <location filename="../mainwindow.cpp" line="3297"/>
        <location filename="../mainwindow.cpp" line="3903"/>
        <source>The test could not be saved.</source>
        <translation>Не удалось сохранить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2063"/>
        <location filename="../mainwindow.cpp" line="2440"/>
        <location filename="../mainwindow.cpp" line="2911"/>
        <location filename="../mainwindow.cpp" line="3299"/>
        <location filename="../mainwindow.cpp" line="3905"/>
        <source>The test could not be saved: %1</source>
        <translation>Не удалось сохранить проверку: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2065"/>
        <location filename="../mainwindow.cpp" line="2445"/>
        <location filename="../mainwindow.cpp" line="2916"/>
        <location filename="../mainwindow.cpp" line="3308"/>
        <location filename="../mainwindow.cpp" line="3920"/>
        <source>Done: %1</source>
        <translation>Готово: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2066"/>
        <location filename="../mainwindow.cpp" line="2463"/>
        <location filename="../mainwindow.cpp" line="2935"/>
        <location filename="../mainwindow.cpp" line="3321"/>
        <location filename="../mainwindow.cpp" line="3944"/>
        <source>Test saved to %1.</source>
        <translation>Проверка сохранена в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2115"/>
        <location filename="../mainwindow.cpp" line="2500"/>
        <location filename="../mainwindow.cpp" line="2972"/>
        <location filename="../mainwindow.cpp" line="3351"/>
        <location filename="../mainwindow.cpp" line="4003"/>
        <source>Stop Test</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2118"/>
        <location filename="../mainwindow.cpp" line="2503"/>
        <location filename="../mainwindow.cpp" line="2975"/>
        <location filename="../mainwindow.cpp" line="3354"/>
        <location filename="../mainwindow.cpp" line="3969"/>
        <location filename="../mainwindow.cpp" line="4006"/>
        <source>Ready</source>
        <translation>Готово к запуску</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2227"/>
        <location filename="../mainwindow.cpp" line="2603"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>Конечная частота не может быть меньше начальной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2229"/>
        <location filename="../mainwindow.cpp" line="2605"/>
        <location filename="../mainwindow.cpp" line="2614"/>
        <location filename="../mainwindow.cpp" line="2619"/>
        <location filename="../mainwindow.cpp" line="3063"/>
        <location filename="../mainwindow.cpp" line="3454"/>
        <source>The step must be greater than zero.</source>
        <translation>Шаг должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2349"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>Шаг %1/%2: %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2393"/>
        <source>Frequency Response stopped</source>
        <translation>Частотная характеристика: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2450"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>Полоса пропускания выше максимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2454"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>Полоса пропускания ниже минимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2457"/>
        <source>No frequency could be measured.</source>
        <translation>Не удалось измерить ни одной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2612"/>
        <source>The last Kp must not be below the first one.</source>
        <translation>Конечный Kp не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2617"/>
        <source>The last Kd must not be below the first one.</source>
        <translation>Конечный Kd не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2627"/>
        <source>The grid has %1 pairs of gains; at most %2 can be run. Make the Kp or Kd step larger.</source>
        <translation>В сетке %1 пар коэффициентов, допускается не больше %2. Увеличьте шаг Kp или Kd.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2793"/>
        <source>Kp %1, Kd %2 — %3 Hz (pair %4/%5)</source>
        <translation>Kp %1, Kd %2 — %3 Гц (пара %4/%5)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2851"/>
        <source>Bandwidth stopped</source>
        <translation>Полоса пропускания: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2920"/>
        <source>Best: Kp %1, Kd %2 — %3 Hz</source>
        <translation>Лучшая пара: Kp %1, Kd %2 — %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2925"/>
        <source>No bandwidth could be determined.</source>
        <translation>Не удалось определить полосу пропускания ни для одной пары.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3057"/>
        <source>The current must be greater than zero.</source>
        <translation>Ток должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3061"/>
        <location filename="../mainwindow.cpp" line="3452"/>
        <source>The last current must not be below the first one.</source>
        <translation>Конечный ток не может быть меньше начального.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3105"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set the current.</source>
        <translation>Передаточное отношение привода (gear) ещё не известно, а без него нельзя задать ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3112"/>
        <source>The test measures the torque with the DYN-200 torque sensor, which is not connected.

%1</source>
        <translation>Проверка измеряет момент датчиком DYN-200, а он не подключён.

%1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3120"/>
        <source>The motor is driven with current in both directions, and the brake is not used: make sure the shaft is held.

kt is set to 1.0 for the test and restored afterwards.

Start the test?</source>
        <translation>На двигатель подаётся ток в обоих направлениях, тормоз не используется: убедитесь, что вал зафиксирован.

На время проверки kt устанавливается в 1.0, после неё исходное значение восстанавливается.

Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3209"/>
        <source>Step %1/%2: %3 A</source>
        <translation>Шаг %1/%2: %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3245"/>
        <location filename="../mainwindow.cpp" line="3802"/>
        <source>The original value of kt may not have been written back: %1

Check it in the Live Test panel.</source>
        <translation>Исходное значение kt, возможно, не восстановлено: %1

Проверьте его на панели Live Test.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3259"/>
        <source>Get k_t stopped</source>
        <translation>Получение k_t остановлено</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3310"/>
        <source>k_t: %1 (+), %2 (-), mean %3 N·m/A</source>
        <translation>k_t: %1 (+), %2 (−), среднее %3 Н·м/А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3314"/>
        <source>The torque constant could not be measured in both directions.</source>
        <translation>Не удалось измерить моментную постоянную в обоих направлениях.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3318"/>
        <source>k_t is negative: check the sign of the torque scale in Preferences.</source>
        <translation>k_t отрицательна: проверьте знак коэффициента момента в Preferences.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3459"/>
        <source>Select at least one stage.</source>
        <translation>Выберите хотя бы один этап.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3512"/>
        <source>These testbench devices are not connected: %1.

%2</source>
        <translation>Не подключены устройства стенда: %1.

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3541"/>
        <source>The gear ratio of the actuator (gear) is not known yet, and the test needs it to set and measure the current.</source>
        <translation>Передаточное число привода (gear) ещё неизвестно, а без него проверка не может задавать и измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3547"/>
        <source>The torque constant of the actuator (kt) is not known yet, and the test needs it to measure the current.</source>
        <translation>Моментная постоянная привода (kt) ещё неизвестна, а без неё проверка не может измерять ток.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3553"/>
        <source>The stall current limit is zero: check max_i of the actuator and the stall settings in Preferences.</source>
        <translation>Предел тока стопорения равен нулю: проверьте max_i привода и параметры стопорения в Preferences.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3570"/>
        <source>The selected stages need testbench devices that are not connected: %1.

%2</source>
        <translation>Для выбранных этапов нужны устройства стенда, которые не подключены: %1.

%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3628"/>
        <source>Disconnect the actuator shaft from the brake so that it turns without load. Make sure the shaft is free and nothing gets in the way of its rotation. Press Continue to measure the no-load characteristics.</source>
        <translation>Разомкните механическую связь вала привода с тормозом, чтобы вал вращался без нагрузки. Убедитесь, что вал свободен и ничто не мешает вращению. Нажмите Continue для снятия характеристик холостого хода.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3633"/>
        <source>Connect the brake to the actuator shaft through the coupling and the torque sensor. Press Continue to measure the load characteristic.</source>
        <translation>Подключите тормоз к валу привода через муфту и датчик момента. Нажмите Continue для снятия нагрузочной характеристики.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3638"/>
        <source>Remove the brake and fit a mechanical stop in its place that locks the shaft rigidly. Press Continue to measure the stall characteristics.</source>
        <translation>Снимите тормоз и установите вместо него механический стопор, жёстко фиксирующий вал. Нажмите Continue для снятия характеристик стопорения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3641"/>
        <source>The actuator will stand under current without turning and heats up quickly. The current rises in %1 steps of %2 s up to %3 A; kt is set to 1.0 for the stage and restored afterwards.</source>
        <translation>Привод будет стоять под током без вращения и быстро нагреваться. Ток растёт %1 ступенями по %2 с до %3 А; на время этапа kt устанавливается равным 1.0, затем восстанавливается.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3659"/>
        <source>Skip stage</source>
        <translation>Пропустить этап</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3660"/>
        <source>Abort test</source>
        <translation>Прервать проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3679"/>
        <location filename="../mainwindow.cpp" line="3680"/>
        <source>The actuator is no longer connected.</source>
        <translation>Привод больше не подключён.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3785"/>
        <source>The stage did not start: %1</source>
        <translation>Этап не запустился: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3851"/>
        <source>No stage was run.</source>
        <translation>Ни один этап не выполнен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3856"/>
        <source>Performance stopped</source>
        <translation>Проверка Performance остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3923"/>
        <source>No-load: %1 %2, %3 A</source>
        <translation>Холостой ход: %1 %2, %3 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3928"/>
        <source>Max efficiency: %1 % at %2 N·m</source>
        <translation>Макс. КПД: %1 % при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3931"/>
        <source>Max power: %1 W at %2 N·m</source>
        <translation>Макс. мощность: %1 Вт при %2 Н·м</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3936"/>
        <source>Stall: %1 N·m, %2 A</source>
        <translation>Стопорение: %1 Н·м, %2 А</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3940"/>
        <source>The torque is negative: check the sign of the torque scale in Preferences.</source>
        <translation>Момент отрицательный: проверьте знак коэффициента момента в Preferences.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3979"/>
        <source>no-load</source>
        <translation>холостой ход</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3982"/>
        <source>loaded</source>
        <translation>нагрузка</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3985"/>
        <source>stall</source>
        <translation>стопорение</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3988"/>
        <source>Stage %1/%2: %3</source>
        <translation>Этап %1/%2: %3</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4054"/>
        <source>Test results</source>
        <translation>Результаты проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4158"/>
        <source>The test being compared</source>
        <translation>Основная проверка сравнения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4282"/>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4283"/>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4300"/>
        <location filename="../mainwindow.cpp" line="4318"/>
        <source>Rename test</source>
        <translation>Переименование проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4301"/>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4332"/>
        <source>Renamed to %1.</source>
        <translation>Переименовано в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4344"/>
        <location filename="../mainwindow.cpp" line="4374"/>
        <source>Delete test</source>
        <translation>Удаление проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4345"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>Удалить проверку «%1» (%2 %3) со всеми её файлами?

Папка удаляется безвозвратно, без перемещения в корзину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4372"/>
        <source>Deleted %1.</source>
        <translation>Удалено: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4453"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>Эти значения исходной проверки выходят за пределы, допустимые сейчас, и были скорректированы:
%1

Проверьте их перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4704"/>
        <source>Write the mean torque constant of this test into the kt register of the actuator?

Current value: %1
New value: %2</source>
        <translation>Записать среднюю моментную постоянную этой проверки в регистр kt привода?

Текущее значение: %1
Новое значение: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4718"/>
        <source>Writing k_t = %1 into the actuator.</source>
        <translation>Запись k_t = %1 в привод.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4732"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 уже существует. Перезаписать?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4733"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>Эти файлы уже существуют:
%1

Перезаписать их?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4833"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>Это основная проверка сравнения. Выберите другую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4837"/>
        <location filename="../mainwindow.cpp" line="6011"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>Сравнивать можно только проверки одного типа.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5829"/>
        <source>Node ID: %1, Model: %2</source>
        <translation>Node ID: %1, модель: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5834"/>
        <source>Node ID: %1, restarting</source>
        <translation>Node ID: %1, перезапуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5837"/>
        <source>No actuator answered on %1.</source>
        <translation>Ни один привод не ответил на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5853"/>
        <source>Node ID: %1</source>
        <translation>Node ID: %1</translation>
    </message>
    <message>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation type="vanished">Сравнивать можно только проверки с той же формой сигнала (%1).</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2681"/>
        <source>Runs: %1 (%2 Kp × %3 Kd)
Frequencies per run: %4
Duration: up to %5</source>
        <translation>Прогонов: %1 (%2 Kp × %3 Kd)
Частот в прогоне: %4
Длительность: до %5</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2930"/>
        <source>Pairs with the bandwidth outside the swept range: %1. The end of the range was recorded for them.</source>
        <translation>Пар, у которых полоса пропускания вне диапазона частот: %1. Для них записана граница диапазона.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5054"/>
        <location filename="../mainwindow.cpp" line="5886"/>
        <source>Disconnect</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5028"/>
        <location filename="../mainwindow.cpp" line="5054"/>
        <location filename="../mainwindow.cpp" line="5731"/>
        <location filename="../mainwindow.cpp" line="5887"/>
        <source>Connecting...</source>
        <translation>Подключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="469"/>
        <location filename="../mainwindow.cpp" line="494"/>
        <source>Duration: %1</source>
        <translation>Длительность: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="478"/>
        <source>%1 frequencies · Duration: %2</source>
        <translation>Частот: %1 · Длительность: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="495"/>
        <source>One of %1 runs · %2 each</source>
        <translation>Один прогон из %1 · %2 каждый</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4910"/>
        <source>Resume</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="4910"/>
        <source>Pause</source>
        <translation>Пауза</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5025"/>
        <location filename="../mainwindow.cpp" line="5054"/>
        <location filename="../mainwindow.cpp" line="5727"/>
        <location filename="../mainwindow.cpp" line="5885"/>
        <source>Disconnecting...</source>
        <translation>Отключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5031"/>
        <source>Connected to actuator node %1</source>
        <translation>Подключено к приводу, узел %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5036"/>
        <location filename="../mainwindow.cpp" line="5740"/>
        <source>The actuator is restarting</source>
        <translation>Привод перезапускается</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5037"/>
        <source>Connected, no actuator found</source>
        <translation>Подключено, привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5040"/>
        <location filename="../mainwindow.cpp" line="5795"/>
        <source>Not connected</source>
        <translation>Не подключено</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5080"/>
        <location filename="../mainwindow.cpp" line="5088"/>
        <location filename="../mainwindow.cpp" line="5271"/>
        <location filename="../mainwindow.cpp" line="5302"/>
        <source>Connection failed</source>
        <translation>Ошибка подключения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5081"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>CAN-интерфейс привода не выбран. Выберите его в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5089"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

Проверьте интерфейс или выберите другой в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5096"/>
        <location filename="../mainwindow.cpp" line="5732"/>
        <source>Listening for actuators on %1...</source>
        <translation>Поиск приводов на %1...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5129"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>Остановка проверки перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5132"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>Остановка Live Test перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5144"/>
        <source>Disconnected.</source>
        <translation>Отключено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5192"/>
        <source>The connection to the testbench board was lost: %1</source>
        <translation>Потеряна связь с платой стенда: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5194"/>
        <source>The torque sensor stopped sending readings: %1</source>
        <translation>Датчик момента перестал присылать показания: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5200"/>
        <source>Torque sensor lost</source>
        <translation>Датчик момента потерян</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5201"/>
        <source>%1

The plot has been switched to Torque.</source>
        <translation>%1

График переключён на Torque.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5245"/>
        <location filename="../mainwindow.cpp" line="5282"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>Ни один привод VBDrive не ответил на %1 за %2 с.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5252"/>
        <location filename="../mainwindow.cpp" line="5256"/>
        <source>These devices are not connected: %1.</source>
        <translation>Не подключены устройства: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5290"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>Другие узлы Cyphal на шине: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5324"/>
        <source>Connected to the testbench board; no actuator found on %1.</source>
        <translation>Подключено к плате стенда; на %1 привод не найден.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="5326"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>Подключено к %1: найден %n привод.</numerusform>
            <numerusform>Подключено к %1: найдено %n привода.</numerusform>
            <numerusform>Подключено к %1: найдено %n приводов.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5336"/>
        <source>node %1 (%2)</source>
        <translation>узел %1 (%2)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5339"/>
        <source>Actuator fault</source>
        <translation>Авария привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5340"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>Эти приводы сообщают об аварии (is_fault = 1): %1.

Проверки на них нельзя запускать, пока авария не устранена.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5355"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>Привод %1 (узел %2) появился на шине и сообщает об аварии.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5358"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>Привод %1 (узел %2) появился на шине.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5433"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5484"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>Привод (узел %1) перестал отправлять heartbeat.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5508"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод %1 (узел %2) перестал отвечать после записи регистров; ожидание его перезапуска...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5529"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>Привод %1 (узел %2) перестал отправлять heartbeat. Соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5538"/>
        <source>Connection lost</source>
        <translation>Связь потеряна</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5556"/>
        <source>Actuator node %1 is back.</source>
        <translation>Привод (узел %1) снова на связи.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5685"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5235"/>
        <source>actuator</source>
        <translation>привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3509"/>
        <location filename="../mainwindow.cpp" line="3564"/>
        <location filename="../mainwindow.cpp" line="3565"/>
        <location filename="../mainwindow.cpp" line="5237"/>
        <source>torque sensor</source>
        <translation>датчик момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3507"/>
        <location filename="../mainwindow.cpp" line="3561"/>
        <location filename="../mainwindow.cpp" line="3562"/>
        <location filename="../mainwindow.cpp" line="5239"/>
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
        <location filename="../mainwindow.cpp" line="5260"/>
        <location filename="../mainwindow.cpp" line="5747"/>
        <source>Testbench is not fully ready</source>
        <translation>Стенд готов не полностью</translation>
    </message>
    <message>
        <source>These devices are not connected: %1</source>
        <translation type="vanished">Не подключены устройства: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5262"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>Проверьте физическое подключение или настройте устройства в окне «Параметры»</translation>
    </message>
    <message>
        <source>This test is not available yet.</source>
        <translation type="vanished">Эта проверка пока недоступна.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5975"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>Подключитесь к приводу, чтобы повторить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6001"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>Просмотр результатов проверок этого типа пока недоступен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6007"/>
        <source>Connect to the actuator to start a new test.</source>
        <translation>Подключитесь к приводу, чтобы начать новую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6023"/>
        <source>Connect to the actuator to run the test.</source>
        <translation>Подключите привод, чтобы запустить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6025"/>
        <source>No actuator found.</source>
        <translation>Привод не найден.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5993"/>
        <location filename="../mainwindow.cpp" line="6027"/>
        <source>The actuator is busy.</source>
        <translation>Привод занят.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5728"/>
        <source>The link closes once the actuator has been switched off.</source>
        <translation>Связь будет закрыта, как только привод будет выключен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5737"/>
        <source>Connect to start a new test. Previous results can be viewed without a connection.</source>
        <translation>Подключитесь, чтобы начать новую проверку. Предыдущие результаты можно смотреть без подключения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5741"/>
        <source>It is picked up again as soon as it is back on the bus.</source>
        <translation>Он будет подхвачен снова, как только вернётся на шину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5743"/>
        <source>No actuator found</source>
        <translation>Привод не найден</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5744"/>
        <source>An actuator is picked up as soon as it appears on %1.</source>
        <translation>Привод будет подхвачен, как только появится на %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5748"/>
        <source>Tests that need the missing devices are not available. Check the physical connection or configure the devices below.</source>
        <translation>Проверки, которым нужны отсутствующие устройства, недоступны. Проверьте физическое подключение или настройте устройства ниже.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5753"/>
        <source>Testbench is ready</source>
        <translation>Стенд готов</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5754"/>
        <source>Choose a test in the New Test list on the left.</source>
        <translation>Выберите проверку в списке «Новая проверка» слева.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5779"/>
        <source>%1: %2, %3 %4</source>
        <translation>%1: %2, %3 %4</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5803"/>
        <source>%1 (actuator)</source>
        <translation>%1 (привод)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5804"/>
        <source>%1 (actuator), %2 (testbench)</source>
        <translation>%1 (привод), %2 (стенд)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5840"/>
        <location filename="../mainwindow.cpp" line="5850"/>
        <source>Searching...</source>
        <translation>Поиск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5986"/>
        <source>Connect an actuator to write k_t into it.</source>
        <translation>Подключите привод, чтобы записать в него k_t.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5988"/>
        <source>This test has no mean torque constant.</source>
        <translation>У этой проверки нет средней моментной постоянной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="5990"/>
        <source>The mean torque constant of this test is not positive: check the sign of the torque scale in Preferences.</source>
        <translation>Средняя моментная постоянная этой проверки не положительна: проверьте знак масштаба момента в Preferences.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6029"/>
        <source>Another test is running.</source>
        <translation>Выполняется другая проверка.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6031"/>
        <source>The previous test is still being saved.</source>
        <translation>Предыдущая проверка ещё сохраняется.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6033"/>
        <source>Correct the conditions marked in red.</source>
        <translation>Исправьте условия, отмеченные красным.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6059"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Отработка траектории». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6068"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Частотная характеристика». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6077"/>
        <source>A Bandwidth test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Полоса пропускания». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6086"/>
        <source>A Get k_t test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка Get k_t. Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6095"/>
        <source>A Performance test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка Performance. Остановить её и закрыть программу? Собранные данные будут потеряны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6109"/>
        <source>Stopping the test before closing...</source>
        <translation>Остановка проверки перед закрытием...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="6110"/>
        <source>Stopping Live Test before closing...</source>
        <translation>Остановка Live Test перед закрытием...</translation>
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
        <translation>Единицы угла:</translation>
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
        <translation>Максимальное время в live plot:</translation>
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
        <location filename="../ui/preferences_dialog.cpp" line="290"/>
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
        <translation>Node ID:</translation>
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
        <translation type="unfinished"></translation>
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
        <translation>Наибольший ток тормоза, который можно ввести на панели Live Test.</translation>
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
        <translation>Bandwidth запрашивает подтверждение, если расчётная длительность превышает это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="905"/>
        <source>Stall maximum current:</source>
        <translation>Макс. ток стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="927"/>
        <source>The Stall stage of Performance raises the current up to this value, or to the actuator&apos;s max_i when that is lower.</source>
        <translation>На этапе Stall проверки Performance ток растёт до этого значения или до max_i привода, если он меньше.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="934"/>
        <source>Stall steps:</source>
        <translation>Ступеней стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="947"/>
        <source>The number of equal current steps of the Stall stage.</source>
        <translation>Число равных ступеней тока на этапе Stall.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="954"/>
        <source>Stall step duration:</source>
        <translation>Длительность ступени стопорения:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="976"/>
        <source>How long each current step of the Stall stage is held.</source>
        <translation>Сколько удерживается каждая ступень тока на этапе Stall.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="983"/>
        <source>Stall position tolerance:</source>
        <translation>Допуск положения при стопорении:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1002"/>
        <source> rad</source>
        <translation> rad</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="1005"/>
        <source>The Stall stage is stopped when the shaft moves further than this from where the stage began: it is not locked. Backlash and the twist of the coupling must stay inside it.</source>
        <translation>Этап Stall прерывается, если вал сместился от начального положения больше чем на это значение: значит, он не зафиксирован. Люфт и закручивание муфты должны укладываться в этот допуск.</translation>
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
        <location filename="../ui/preferences_dialog.cpp" line="238"/>
        <source>Not selected</source>
        <translation>Не выбран</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="246"/>
        <source>%1 (down)</source>
        <translation>%1 (выключен)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="255"/>
        <source>%1 (not found)</source>
        <translation>%1 (не найден)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="257"/>
        <source>This interface is not present in the system right now.</source>
        <translation>Сейчас этого интерфейса нет в системе.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="268"/>
        <source>Select the recent_tests folder</source>
        <translation>Выберите папку recent_tests</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="276"/>
        <source>System</source>
        <translation>Системный</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="278"/>
        <source>Disconnect to change.</source>
        <translation>Отключитесь, чтобы изменить.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="296"/>
        <source>No CAN interface has been used yet.</source>
        <translation>CAN-интерфейс ещё не использовался.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="298"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>Последнее подключение: %1, Node ID %2.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="301"/>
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
        <translation>Температура (%1) %2 °C превысила предел %3 °C, заданный в Preferences.</translation>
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
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>SignalPreview</name>
    <message>
        <location filename="../ui/signal_preview.cpp" line="42"/>
        <location filename="../ui/signal_preview.cpp" line="72"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="99"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="101"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="103"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/signal_preview.cpp" line="110"/>
        <source>f, Hz</source>
        <translation>f, Гц</translation>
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
        <location filename="../ui/freq_resp_view.cpp" line="48"/>
        <source>Frequency Response</source>
        <translation>Частотная характеристика</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="70"/>
        <source>Bode</source>
        <translation>АФЧХ</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="91"/>
        <source>Sin %1 Hz</source>
        <translation>Синус %1 Гц</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="131"/>
        <source>f, Hz</source>
        <translation>f, Гц</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="132"/>
        <location filename="../ui/freq_resp_view.cpp" line="147"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="133"/>
        <source>Phase, %1</source>
        <translation>Фаза, %1</translation>
    </message>
    <message>
        <location filename="../ui/freq_resp_view.cpp" line="168"/>
        <source>Phase</source>
        <translation>Фаза</translation>
    </message>
</context>
<context>
    <name>get_kt_view</name>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="34"/>
        <source>CW</source>
        <translation>по часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="39"/>
        <source>CCW</source>
        <translation>против часовой</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="44"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="94"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="119"/>
        <source>Torque vs Current</source>
        <translation>Момент от тока</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="121"/>
        <source>k_t vs Current</source>
        <translation>k_t от тока</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="123"/>
        <source>Torque Deviation</source>
        <translation>Отклонение момента</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="142"/>
        <source>Step %1 (%2 A)</source>
        <translation>Шаг %1 (%2 А)</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="177"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="191"/>
        <source>k_t %1 I</source>
        <translation>k_t %1 I</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="249"/>
        <source>k_t, N%1m/A</source>
        <translation>k_t, Н%1м/А</translation>
    </message>
    <message>
        <location filename="../ui/get_kt_view.cpp" line="274"/>
        <source>Current set-point, A</source>
        <translation>Задание тока, А</translation>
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
        <translation>Node ID</translation>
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
        <location filename="../ui/performance_view.cpp" line="64"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="91"/>
        <source>Performance Curves</source>
        <translation>Рабочие характеристики</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="112"/>
        <source>No-load</source>
        <translation>Холостой ход</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="119"/>
        <source>Brake %1 A</source>
        <translation>Тормоз %1 А</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="126"/>
        <source>Stall</source>
        <translation>Стопорение</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="155"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="170"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="171"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="176"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="177"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="180"/>
        <source>Mechanical power</source>
        <translation>Механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="181"/>
        <source>Mechanical power, W</source>
        <translation>Механическая мощность, Вт</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="184"/>
        <source>Efficiency</source>
        <translation>КПД</translation>
    </message>
    <message>
        <location filename="../ui/performance_view.cpp" line="185"/>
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
</TS>
