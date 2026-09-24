<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ru_RU">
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
        <location filename="../ui/compare_controller.cpp" line="212"/>
        <source>Compare · %1</source>
        <translation>Сравнение · %1</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="212"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="218"/>
        <source>Select a test in the list to compare</source>
        <translation>Выберите проверку в списке для сравнения</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="238"/>
        <source>(interrupted)</source>
        <translation>(прервана)</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="270"/>
        <source>Metric</source>
        <translation>Параметр</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="272"/>
        <source>Difference</source>
        <translation>Разница</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="443"/>
        <source>%1 — reference</source>
        <translation>%1 — задание</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="446"/>
        <source>%1 — DYN-200</source>
        <translation>%1 — DYN-200</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="455"/>
        <source>%1 has no %2 data.</source>
        <translation>В проверке %1 нет данных: %2.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="463"/>
        <source>Loading...</source>
        <translation>Загрузка...</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="539"/>
        <source>The recordings of these tests are not loaded.</source>
        <translation>Записи этих проверок не загружены.</translation>
    </message>
    <message>
        <location filename="../ui/compare_controller.cpp" line="548"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
</context>
<context>
    <name>ConfigManager</name>
    <message>
        <location filename="../ui/config_manager.cpp" line="357"/>
        <location filename="../ui/config_manager.cpp" line="483"/>
        <source>Cannot write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="495"/>
        <source>Settings loaded.</source>
        <translation>Настройки загружены.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="497"/>
        <source>No settings file found; defaults are in use.</source>
        <translation>Файл настроек не найден, используются значения по умолчанию.</translation>
    </message>
    <message>
        <location filename="../ui/config_manager.cpp" line="500"/>
        <source>Settings file could not be read; defaults are in use.</source>
        <translation>Не удалось прочитать файл настроек, используются значения по умолчанию.</translation>
    </message>
</context>
<context>
    <name>CyphalBridge</name>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="138"/>
        <source>The Cyphal stack reported an internal error.</source>
        <translation>Стек Cyphal сообщил о внутренней ошибке.</translation>
    </message>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="156"/>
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
        <location filename="../transport/drive_link.cpp" line="432"/>
        <source>These registers were rejected by the actuator: %1</source>
        <translation>Привод отклонил запись регистров: %1</translation>
    </message>
    <message>
        <location filename="../transport/drive_link.cpp" line="514"/>
        <source>These values were not sent because they do not fit the register: %1</source>
        <translation>Эти значения не отправлены, так как не подходят регистру: %1</translation>
    </message>
</context>
<context>
    <name>FreqRespSession</name>
    <message>
        <location filename="../control/freq_response_session.cpp" line="77"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="179"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="241"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="262"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/freq_response_session.cpp" line="274"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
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
        <location filename="../ui/live_plot_controller.cpp" line="681"/>
        <location filename="../ui/live_plot_controller.cpp" line="697"/>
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
        <location filename="../ui/live_plot_controller.cpp" line="704"/>
        <location filename="../ui/live_plot_controller.cpp" line="747"/>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>LiveTestSession</name>
    <message>
        <location filename="../control/live_test_session.cpp" line="177"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/live_test_session.cpp" line="194"/>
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
        <location filename="../mainwindow.ui" line="29"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4159"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4161"/>
        <source>VBDrive Analyzer</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="36"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4162"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="60"/>
        <location filename="../mainwindow.cpp" line="2978"/>
        <location filename="../mainwindow.cpp" line="3540"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4163"/>
        <source>Connect</source>
        <translation>Подключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="74"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4164"/>
        <source>Node ID:</source>
        <translation type="unfinished">Node ID:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="91"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4165"/>
        <source>VBDrive 4310R10</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="105"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4166"/>
        <source>Bus Voltage:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="112"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4167"/>
        <source>24.1 V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="126"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4168"/>
        <source>Motor Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="133"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4169"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;28 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="147"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4170"/>
        <source>MCU Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="154"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4171"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;45 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="168"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4172"/>
        <source>k_t:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="175"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4173"/>
        <source>0.73</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4174"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Select test</source>
        <translation type="vanished">Выберите проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="221"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4176"/>
        <source>&lt;Select test&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="226"/>
        <location filename="../mainwindow.cpp" line="486"/>
        <location filename="../mainwindow.cpp" line="1219"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4177"/>
        <source>Live Test</source>
        <translation>Живой тест</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="231"/>
        <location filename="../mainwindow.ui" line="283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4178"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4187"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="236"/>
        <location filename="../mainwindow.ui" line="288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4179"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4188"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="241"/>
        <location filename="../mainwindow.ui" line="293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4180"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4189"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="246"/>
        <location filename="../mainwindow.ui" line="298"/>
        <location filename="../mainwindow.cpp" line="2024"/>
        <location filename="../mainwindow.cpp" line="2116"/>
        <location filename="../mainwindow.cpp" line="2132"/>
        <location filename="../mainwindow.cpp" line="2187"/>
        <location filename="../mainwindow.cpp" line="3640"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4190"/>
        <source>Frequency Response</source>
        <translation>Частотная характеристика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="251"/>
        <location filename="../mainwindow.ui" line="303"/>
        <location filename="../mainwindow.cpp" line="1552"/>
        <location filename="../mainwindow.cpp" line="1743"/>
        <location filename="../mainwindow.cpp" line="1759"/>
        <location filename="../mainwindow.cpp" line="1766"/>
        <location filename="../mainwindow.cpp" line="1819"/>
        <location filename="../mainwindow.cpp" line="3631"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4182"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4191"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4184"/>
        <source>NEW TEST</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="275"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4186"/>
        <source>RECENT RESULTS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4196"/>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="317"/>
        <location filename="../mainwindow.ui" line="436"/>
        <location filename="../mainwindow.ui" line="908"/>
        <location filename="../mainwindow.ui" line="1077"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4202"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4228"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4234"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="322"/>
        <location filename="../mainwindow.ui" line="456"/>
        <location filename="../mainwindow.ui" line="934"/>
        <location filename="../mainwindow.ui" line="1097"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4203"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4229"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4235"/>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4198"/>
        <source>Step Response</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="385"/>
        <location filename="../mainwindow.ui" line="844"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4199"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4226"/>
        <source>x</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4200"/>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="416"/>
        <location filename="../mainwindow.ui" line="1681"/>
        <location filename="../mainwindow.ui" line="2208"/>
        <location filename="../mainwindow.ui" line="3757"/>
        <location filename="../mainwindow.ui" line="4290"/>
        <location filename="../mainwindow.ui" line="4947"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4201"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4267"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4301"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4404"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4440"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4482"/>
        <source>Test Name</source>
        <translation>Имя проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="476"/>
        <location filename="../mainwindow.ui" line="964"/>
        <location filename="../mainwindow.ui" line="1127"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4204"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4230"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4236"/>
        <source>Comment:</source>
        <translation>Комментарий:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="483"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4205"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="516"/>
        <location filename="../mainwindow.ui" line="1185"/>
        <location filename="../mainwindow.ui" line="1482"/>
        <location filename="../mainwindow.ui" line="2098"/>
        <location filename="../mainwindow.ui" line="3695"/>
        <location filename="../mainwindow.ui" line="4208"/>
        <location filename="../mainwindow.ui" line="4735"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4207"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4238"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4253"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4294"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4401"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4435"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4471"/>
        <source>Conditions</source>
        <translation>Условия</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2252"/>
        <location filename="../mainwindow.ui" line="3076"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4305"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4355"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2291"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4308"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="557"/>
        <location filename="../mainwindow.ui" line="1217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4208"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4239"/>
        <source>Numerical Results</source>
        <translation>Численные результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="585"/>
        <location filename="../mainwindow.ui" line="1258"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4210"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4240"/>
        <source>Plot Type:</source>
        <translation>Тип графика:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="608"/>
        <location filename="../mainwindow.ui" line="1294"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4211"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4241"/>
        <source>Data:</source>
        <translation>Данные:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1570"/>
        <location filename="../mainwindow.ui" line="1986"/>
        <location filename="../mainwindow.ui" line="2343"/>
        <location filename="../mainwindow.ui" line="2645"/>
        <location filename="../mainwindow.ui" line="2838"/>
        <location filename="../mainwindow.ui" line="3183"/>
        <location filename="../mainwindow.ui" line="3482"/>
        <location filename="../mainwindow.ui" line="4091"/>
        <location filename="../mainwindow.ui" line="4623"/>
        <location filename="../mainwindow.ui" line="4960"/>
        <location filename="../mainwindow.ui" line="5455"/>
        <location filename="../mainwindow.cpp" line="177"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4287"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4332"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4344"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4361"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4379"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4427"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4464"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4484"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4516"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1584"/>
        <location filename="../mainwindow.ui" line="1991"/>
        <location filename="../mainwindow.ui" line="2357"/>
        <location filename="../mainwindow.ui" line="2650"/>
        <location filename="../mainwindow.ui" line="2871"/>
        <location filename="../mainwindow.ui" line="3176"/>
        <location filename="../mainwindow.ui" line="3487"/>
        <location filename="../mainwindow.ui" line="4096"/>
        <location filename="../mainwindow.ui" line="4628"/>
        <location filename="../mainwindow.ui" line="4974"/>
        <location filename="../mainwindow.ui" line="5460"/>
        <location filename="../mainwindow.cpp" line="179"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4261"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4315"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4333"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4360"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4380"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4428"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4465"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4517"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1591"/>
        <location filename="../mainwindow.ui" line="1996"/>
        <location filename="../mainwindow.ui" line="2364"/>
        <location filename="../mainwindow.ui" line="2655"/>
        <location filename="../mainwindow.ui" line="2904"/>
        <location filename="../mainwindow.ui" line="3169"/>
        <location filename="../mainwindow.ui" line="3492"/>
        <location filename="../mainwindow.ui" line="4101"/>
        <location filename="../mainwindow.ui" line="4633"/>
        <location filename="../mainwindow.ui" line="4981"/>
        <location filename="../mainwindow.ui" line="5465"/>
        <location filename="../mainwindow.cpp" line="181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4262"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4289"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4316"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4334"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4348"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4381"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4429"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4466"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4487"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4518"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation type="obsolete">Температура</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="191"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="751"/>
        <location filename="../mainwindow.cpp" line="2677"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4220"/>
        <source>Run Again</source>
        <translation>Повторить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="758"/>
        <location filename="../mainwindow.cpp" line="2762"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4221"/>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="765"/>
        <location filename="../mainwindow.ui" line="1324"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4222"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4242"/>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="785"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4223"/>
        <source>Write k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="818"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4225"/>
        <source>COMPARE · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="878"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4227"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="977"/>
        <location filename="../mainwindow.ui" line="1140"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4231"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4237"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1014"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4232"/>
        <source>VS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1047"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4233"/>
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
        <location filename="../mainwindow.ui" line="1469"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4252"/>
        <source>NEW TEST · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1506"/>
        <location filename="../mainwindow.ui" line="1525"/>
        <location filename="../mainwindow.ui" line="1627"/>
        <location filename="../mainwindow.ui" line="2152"/>
        <location filename="../mainwindow.ui" line="3083"/>
        <location filename="../mainwindow.ui" line="4821"/>
        <location filename="../mainwindow.ui" line="4896"/>
        <location filename="../mainwindow.ui" line="5083"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4254"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4255"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4265"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4297"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4356"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4474"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4479"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4494"/>
        <source> Hz</source>
        <translation type="unfinished"> Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1550"/>
        <location filename="../mainwindow.ui" line="2215"/>
        <location filename="../mainwindow.ui" line="3043"/>
        <location filename="../mainwindow.ui" line="5070"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4256"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4302"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4353"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4493"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1557"/>
        <location filename="../mainwindow.ui" line="2201"/>
        <location filename="../mainwindow.ui" line="3837"/>
        <location filename="../mainwindow.ui" line="4372"/>
        <location filename="../mainwindow.ui" line="4791"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4257"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4300"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4409"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4446"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4472"/>
        <source>Comment</source>
        <translation>Комментарий</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1564"/>
        <location filename="../mainwindow.ui" line="2337"/>
        <location filename="../mainwindow.ui" line="4954"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4258"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4483"/>
        <source>Reference Value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1577"/>
        <location filename="../mainwindow.ui" line="2350"/>
        <location filename="../mainwindow.ui" line="4967"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4260"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4314"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4485"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1607"/>
        <location filename="../mainwindow.ui" line="2145"/>
        <location filename="../mainwindow.ui" line="2937"/>
        <location filename="../mainwindow.ui" line="3109"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4296"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4350"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4357"/>
        <source>Kp</source>
        <translation type="unfinished">Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1620"/>
        <location filename="../mainwindow.ui" line="2222"/>
        <location filename="../mainwindow.ui" line="2967"/>
        <location filename="../mainwindow.ui" line="3139"/>
        <location filename="../mainwindow.ui" line="4365"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4264"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4303"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4351"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4358"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4445"/>
        <source>Kd</source>
        <translation type="unfinished">Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1662"/>
        <location filename="../mainwindow.ui" line="2318"/>
        <location filename="../mainwindow.ui" line="2845"/>
        <location filename="../mainwindow.ui" line="3050"/>
        <location filename="../mainwindow.ui" line="4921"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4266"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4345"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4354"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4480"/>
        <source> rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1710"/>
        <location filename="../mainwindow.ui" line="5034"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4491"/>
        <source>First Frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1723"/>
        <location filename="../mainwindow.ui" line="2755"/>
        <location filename="../mainwindow.ui" line="3770"/>
        <location filename="../mainwindow.ui" line="4232"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4269"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4339"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4405"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4436"/>
        <source>Step</source>
        <translation>Ступенька</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1736"/>
        <location filename="../mainwindow.ui" line="4808"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4270"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4473"/>
        <source>Last Frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1786"/>
        <location filename="../mainwindow.ui" line="2462"/>
        <location filename="../mainwindow.ui" line="3891"/>
        <location filename="../mainwindow.ui" line="4423"/>
        <location filename="../mainwindow.ui" line="5190"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4271"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4318"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4411"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4448"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4496"/>
        <source>Running Test...</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1836"/>
        <location filename="../mainwindow.ui" line="5238"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4272"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4497"/>
        <source>Current Frequency:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1843"/>
        <location filename="../mainwindow.ui" line="3948"/>
        <location filename="../mainwindow.ui" line="4480"/>
        <location filename="../mainwindow.ui" line="5245"/>
        <location filename="../mainwindow.ui" line="5276"/>
        <location filename="../mainwindow.ui" line="5300"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4273"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4413"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4450"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4498"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4501"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4503"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1853"/>
        <location filename="../mainwindow.ui" line="5255"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4274"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4499"/>
        <source>Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1867"/>
        <location filename="../mainwindow.ui" line="2563"/>
        <location filename="../mainwindow.ui" line="3972"/>
        <location filename="../mainwindow.ui" line="4504"/>
        <location filename="../mainwindow.ui" line="5350"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4276"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4325"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4416"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4453"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4507"/>
        <source>Position:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1874"/>
        <location filename="../mainwindow.ui" line="2532"/>
        <location filename="../mainwindow.ui" line="3979"/>
        <location filename="../mainwindow.ui" line="4511"/>
        <location filename="../mainwindow.ui" line="5398"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4277"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4321"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4417"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4454"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4513"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1884"/>
        <location filename="../mainwindow.ui" line="2556"/>
        <location filename="../mainwindow.ui" line="3989"/>
        <location filename="../mainwindow.ui" line="4521"/>
        <location filename="../mainwindow.ui" line="5357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4278"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4324"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4455"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4508"/>
        <source>rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1891"/>
        <location filename="../mainwindow.ui" line="2570"/>
        <location filename="../mainwindow.ui" line="3996"/>
        <location filename="../mainwindow.ui" line="4528"/>
        <location filename="../mainwindow.ui" line="5343"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4279"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4326"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4419"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4456"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4506"/>
        <source>Velocity:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1898"/>
        <location filename="../mainwindow.ui" line="2512"/>
        <location filename="../mainwindow.ui" line="4003"/>
        <location filename="../mainwindow.ui" line="4535"/>
        <location filename="../mainwindow.ui" line="5364"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4280"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4319"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4420"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4509"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1908"/>
        <location filename="../mainwindow.ui" line="2542"/>
        <location filename="../mainwindow.ui" line="4013"/>
        <location filename="../mainwindow.ui" line="4545"/>
        <location filename="../mainwindow.ui" line="5336"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4281"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4322"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4421"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4458"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4505"/>
        <source>rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1915"/>
        <location filename="../mainwindow.ui" line="2577"/>
        <location filename="../mainwindow.ui" line="4020"/>
        <location filename="../mainwindow.ui" line="4552"/>
        <location filename="../mainwindow.ui" line="5391"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4282"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4327"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4422"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4459"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4512"/>
        <source>Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1922"/>
        <location filename="../mainwindow.ui" line="2522"/>
        <location filename="../mainwindow.ui" line="4027"/>
        <location filename="../mainwindow.ui" line="4559"/>
        <location filename="../mainwindow.ui" line="5374"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4320"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4423"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4460"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4510"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1932"/>
        <location filename="../mainwindow.ui" line="2584"/>
        <location filename="../mainwindow.ui" line="3958"/>
        <location filename="../mainwindow.ui" line="4037"/>
        <location filename="../mainwindow.ui" line="4569"/>
        <location filename="../mainwindow.ui" line="5384"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4284"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4328"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4414"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4424"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4461"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4511"/>
        <source>N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1965"/>
        <location filename="../mainwindow.ui" line="2624"/>
        <location filename="../mainwindow.ui" line="3461"/>
        <location filename="../mainwindow.ui" line="4070"/>
        <location filename="../mainwindow.ui" line="4602"/>
        <location filename="../mainwindow.ui" line="5434"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4286"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4331"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4378"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4426"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4463"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4515"/>
        <source>Live Signal</source>
        <translation>Отображаемый сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2051"/>
        <location filename="../mainwindow.ui" line="2710"/>
        <location filename="../mainwindow.ui" line="4161"/>
        <location filename="../mainwindow.ui" line="4688"/>
        <location filename="../mainwindow.ui" line="5520"/>
        <location filename="../mainwindow.cpp" line="1869"/>
        <location filename="../mainwindow.cpp" line="2251"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4291"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4336"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4432"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4468"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4520"/>
        <source>Run Test</source>
        <translation>Запустить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2085"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4293"/>
        <source>NEW TEST · TRAJECTORY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2122"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4295"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2187"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4298"/>
        <source>k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4299"/>
        <source>I_Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2245"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4304"/>
        <source>I_Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4306"/>
        <source>I_Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2285"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4307"/>
        <source>Trajectory Form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2298"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4309"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2305"/>
        <location filename="../mainwindow.ui" line="2779"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4310"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4342"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2406"/>
        <location filename="../mainwindow.ui" line="3311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4317"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4369"/>
        <source> N·m/A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2734"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4338"/>
        <source>Trajectory</source>
        <translation>Траектория</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2765"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4340"/>
        <source>Sin</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2772"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4341"/>
        <source>Meander</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2811"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4343"/>
        <source>Step Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2878"/>
        <location filename="../mainwindow.ui" line="4242"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4347"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4437"/>
        <source> rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2911"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4349"/>
        <source> N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3019"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4352"/>
        <source>Trajectory Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3193"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4362"/>
        <source>+derivative</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3207"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4363"/>
        <source>Brake</source>
        <translation>Тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3213"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4364"/>
        <source>Voltage</source>
        <translation>Напряжение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3226"/>
        <location filename="../mainwindow.ui" line="4261"/>
        <location filename="../mainwindow.ui" line="4327"/>
        <location filename="../mainwindow.ui" line="4346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4365"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4438"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4443"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4444"/>
        <source> V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3270"/>
        <location filename="../mainwindow.cpp" line="1235"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4366"/>
        <source>Run</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3292"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4367"/>
        <source>Registers</source>
        <translation>Регистры</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3298"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4368"/>
        <source>Torque const</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3330"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4370"/>
        <source>Current Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4371"/>
        <source>Current Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3388"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4372"/>
        <source>Current Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3417"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4373"/>
        <source>Write</source>
        <translation>Записать</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3424"/>
        <location filename="../mainwindow.ui" line="3431"/>
        <location filename="../mainwindow.ui" line="3438"/>
        <location filename="../mainwindow.ui" line="3445"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4374"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4375"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4377"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3497"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4382"/>
        <source>Ext Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3502"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4383"/>
        <source>Ext Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3507"/>
        <location filename="../mainwindow.ui" line="4106"/>
        <location filename="../mainwindow.cpp" line="189"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4384"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4430"/>
        <source>Motor Temp</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3529"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4387"/>
        <source>Play/Pause Plot Data</source>
        <translation>Пауза/продолжить отрисовку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3549"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4390"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="665"/>
        <location filename="../mainwindow.ui" line="1365"/>
        <location filename="../mainwindow.ui" line="3576"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4212"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4243"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4391"/>
        <source>X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="672"/>
        <location filename="../mainwindow.ui" line="693"/>
        <location filename="../mainwindow.ui" line="714"/>
        <location filename="../mainwindow.ui" line="735"/>
        <location filename="../mainwindow.ui" line="1372"/>
        <location filename="../mainwindow.ui" line="1393"/>
        <location filename="../mainwindow.ui" line="1414"/>
        <location filename="../mainwindow.ui" line="1435"/>
        <location filename="../mainwindow.ui" line="3583"/>
        <location filename="../mainwindow.ui" line="3604"/>
        <location filename="../mainwindow.ui" line="3625"/>
        <location filename="../mainwindow.ui" line="3646"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4213"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4215"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4219"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4244"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4248"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4250"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4394"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4398"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="686"/>
        <location filename="../mainwindow.ui" line="1386"/>
        <location filename="../mainwindow.ui" line="3597"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4245"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4393"/>
        <source>Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="707"/>
        <location filename="../mainwindow.ui" line="1407"/>
        <location filename="../mainwindow.ui" line="3618"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4247"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4395"/>
        <source>Dist X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="728"/>
        <location filename="../mainwindow.ui" line="1428"/>
        <location filename="../mainwindow.ui" line="3639"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4218"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4249"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4397"/>
        <source>Dist Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3682"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4400"/>
        <source>NEW TEST · GET TORQUE CONSTANT</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3725"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4402"/>
        <source>First Torque</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3732"/>
        <location filename="../mainwindow.ui" line="3790"/>
        <location filename="../mainwindow.ui" line="3809"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4403"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4407"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4408"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3783"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4406"/>
        <source>Last Torque</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3941"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4412"/>
        <source>Current Desired Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4434"/>
        <source>NEW TEST · PERFORMANCE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4280"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4439"/>
        <source>Last Ext Current</source>
        <translation>Конечное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4441"/>
        <source>First Ext Current</source>
        <translation>Начальное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4320"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4442"/>
        <source>Ref Velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4473"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4449"/>
        <source>External Current:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4490"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4451"/>
        <source>A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4722"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4470"/>
        <source>NEW TEST · BANDWIDTH</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4840"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4475"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4854"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4477"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4883"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4478"/>
        <source>Step Kp</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4940"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4481"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4991"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4488"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5020"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4489"/>
        <source>Step Frequency</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5063"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4492"/>
        <source>Step Kd</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5269"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4500"/>
        <source>Current Kp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4502"/>
        <source>Current Kd:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5555"/>
        <location filename="../mainwindow.cpp" line="3486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4521"/>
        <source>No actuator connected</source>
        <translation>Привод не подключён</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5578"/>
        <location filename="../mainwindow.cpp" line="3488"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4522"/>
        <source>Press the Connect button in the top-left corner to start a new test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5601"/>
        <location filename="../mainwindow.cpp" line="3489"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4523"/>
        <source>You can still view previous results</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="183"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="185"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="187"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="489"/>
        <source>Live Test was stopped: %1</source>
        <translation>Live Test остановлен: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="493"/>
        <source>Live Test stopped</source>
        <translation>Live Test остановлен</translation>
    </message>
    <message>
        <source>Saving plots is not available yet.</source>
        <translation type="vanished">Сохранение графиков пока недоступно.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="519"/>
        <location filename="../mainwindow.cpp" line="2713"/>
        <source>No file was selected.</source>
        <translation>Файл не выбран.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="543"/>
        <location filename="../mainwindow.cpp" line="2720"/>
        <source>Saved to %1.</source>
        <translation>Сохранено в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="545"/>
        <location filename="../mainwindow.cpp" line="2698"/>
        <location filename="../mainwindow.cpp" line="2722"/>
        <source>Save plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="811"/>
        <location filename="../mainwindow.cpp" line="3577"/>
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
        <location filename="../mainwindow.cpp" line="1238"/>
        <source>Starting...</source>
        <translation>Запуск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1241"/>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1244"/>
        <location filename="../mainwindow.cpp" line="1871"/>
        <location filename="../mainwindow.cpp" line="2253"/>
        <source>Stopping...</source>
        <translation>Остановка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1344"/>
        <source>No changes to write.</source>
        <translation>Нет изменений для записи.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1349"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>Запись %n регистра; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1367"/>
        <source>Some registers were not written</source>
        <translation>Часть регистров не записана</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1380"/>
        <source>Registers written.</source>
        <translation>Регистры записаны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1398"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>Тормоз не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1402"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>Датчик момента DYN-200 не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1479"/>
        <location filename="../mainwindow.cpp" line="1970"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>Амплитуда должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1481"/>
        <location filename="../mainwindow.cpp" line="1973"/>
        <source>The frequency must be greater than zero.</source>
        <translation>Частота должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1593"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>Привод не присылает телеметрию (voltbro.foc.State), поэтому проверке нечего записывать.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1599"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>Вал вращается со скоростью %1 rad/s. Дождитесь остановки вала перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1613"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>Вал находится в положении %1 %2. Задание по положению начинается с нуля, поэтому при старте проверки привод переместит вал в ноль.

Запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1653"/>
        <source>%1 h %2 min</source>
        <translation>%1 ч %2 мин</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1654"/>
        <source>%1 min %2 s</source>
        <translation>%1 мин %2 с</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1655"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1660"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуту, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуты, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минут, заданного в Preferences.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1664"/>
        <source>Start the test?</source>
        <translation>Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1665"/>
        <source>Continue</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1677"/>
        <location filename="../mainwindow.cpp" line="2058"/>
        <source>Preparing...</source>
        <translation>Подготовка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1680"/>
        <location filename="../mainwindow.cpp" line="2061"/>
        <source>Finishing...</source>
        <translation>Завершение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1727"/>
        <source>Running: period %1/%2</source>
        <translation>Выполняется: период %1/%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1736"/>
        <location filename="../mainwindow.cpp" line="2109"/>
        <source>Cancelled.</source>
        <translation>Отменено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1739"/>
        <location filename="../mainwindow.cpp" line="2112"/>
        <source>The test did not start.</source>
        <translation>Проверка не запустилась.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1744"/>
        <location filename="../mainwindow.cpp" line="2117"/>
        <source>The test did not start: %1</source>
        <translation>Проверка не запустилась: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1760"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>Исходные значения kt, kp, ki и kd, возможно, не были восстановлены: %1

Проверьте их на панели Live Test.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1772"/>
        <location filename="../mainwindow.cpp" line="2137"/>
        <source>Stopped.</source>
        <translation>Остановлено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1773"/>
        <location filename="../mainwindow.cpp" line="2138"/>
        <source>Stopped: %1</source>
        <translation>Остановлено: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1777"/>
        <source>Trajectory Response stopped</source>
        <translation>Отработка траектории остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1629"/>
        <source>The test was stopped before the end.</source>
        <translation>Проверка остановлена до завершения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1630"/>
        <source>The test was stopped: %1</source>
        <translation>Проверка остановлена: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1631"/>
        <source>Save the data collected so far?</source>
        <translation>Сохранить уже собранные данные?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1778"/>
        <location filename="../mainwindow.cpp" line="2143"/>
        <source>Stopped; the data were discarded.</source>
        <translation>Остановлено, данные не сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1797"/>
        <location filename="../mainwindow.cpp" line="2159"/>
        <source>Calculating...</source>
        <translation>Расчёт...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1805"/>
        <location filename="../mainwindow.cpp" line="2172"/>
        <source>Saving...</source>
        <translation>Сохранение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1818"/>
        <location filename="../mainwindow.cpp" line="2186"/>
        <source>The test could not be saved.</source>
        <translation>Не удалось сохранить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1820"/>
        <location filename="../mainwindow.cpp" line="2188"/>
        <source>The test could not be saved: %1</source>
        <translation>Не удалось сохранить проверку: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1822"/>
        <location filename="../mainwindow.cpp" line="2193"/>
        <source>Done: %1</source>
        <translation>Готово: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1823"/>
        <location filename="../mainwindow.cpp" line="2211"/>
        <source>Test saved to %1.</source>
        <translation>Проверка сохранена в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1872"/>
        <location filename="../mainwindow.cpp" line="2254"/>
        <source>Stop Test</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1875"/>
        <location filename="../mainwindow.cpp" line="2257"/>
        <source>Ready</source>
        <translation>Готово к запуску</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1977"/>
        <source>The last frequency must not be below the first one.</source>
        <translation>Конечная частота не может быть меньше начальной.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1979"/>
        <source>The step must be greater than zero.</source>
        <translation>Шаг должен быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2098"/>
        <source>Step %1/%2: %3 Hz</source>
        <translation>Шаг %1/%2: %3 Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2142"/>
        <source>Frequency Response stopped</source>
        <translation>Частотная характеристика: проверка остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2198"/>
        <source>The bandwidth is above the highest frequency tested.</source>
        <translation>Полоса пропускания выше максимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2202"/>
        <source>The bandwidth is below the lowest frequency tested.</source>
        <translation>Полоса пропускания ниже минимальной проверенной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2205"/>
        <source>No frequency could be measured.</source>
        <translation>Не удалось измерить ни одной частоты.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2307"/>
        <source>Test results</source>
        <translation>Результаты проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2404"/>
        <source>The test being compared</source>
        <translation>Основная проверка сравнения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2497"/>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2498"/>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2515"/>
        <location filename="../mainwindow.cpp" line="2533"/>
        <source>Rename test</source>
        <translation>Переименование проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2516"/>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2547"/>
        <source>Renamed to %1.</source>
        <translation>Переименовано в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2559"/>
        <location filename="../mainwindow.cpp" line="2589"/>
        <source>Delete test</source>
        <translation>Удаление проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2560"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>Удалить проверку «%1» (%2 %3) со всеми её файлами?

Папка удаляется безвозвратно, без перемещения в корзину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2587"/>
        <source>Deleted %1.</source>
        <translation>Удалено: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2678"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>Эти значения исходной проверки выходят за пределы, допустимые сейчас, и были скорректированы:
%1

Проверьте их перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2695"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 уже существует. Перезаписать?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2696"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>Эти файлы уже существуют:
%1

Перезаписать их?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2796"/>
        <source>This is the test being compared. Select another test.</source>
        <translation>Это основная проверка сравнения. Выберите другую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2800"/>
        <location filename="../mainwindow.cpp" line="3605"/>
        <source>Only tests of the same type can be compared.</source>
        <translation>Сравнивать можно только проверки одного типа.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2806"/>
        <source>Only tests with the same waveform (%1) can be compared.</source>
        <translation>Сравнивать можно только проверки с той же формой сигнала (%1).</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2978"/>
        <location filename="../mainwindow.cpp" line="3538"/>
        <source>Disconnect</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2978"/>
        <location filename="../mainwindow.cpp" line="3539"/>
        <source>Connecting...</source>
        <translation>Подключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2978"/>
        <location filename="../mainwindow.cpp" line="3537"/>
        <source>Disconnecting...</source>
        <translation>Отключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3003"/>
        <location filename="../mainwindow.cpp" line="3011"/>
        <location filename="../mainwindow.cpp" line="3076"/>
        <location filename="../mainwindow.cpp" line="3101"/>
        <source>Connection failed</source>
        <translation>Ошибка подключения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3004"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>CAN-интерфейс привода не выбран. Выберите его в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3012"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

Проверьте интерфейс или выберите другой в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3019"/>
        <source>Listening for actuators on %1...</source>
        <translation>Поиск приводов на %1...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3045"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>Остановка проверки перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3048"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>Остановка Live Test перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3060"/>
        <source>Disconnected.</source>
        <translation>Отключено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3085"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>Ни один привод VBDrive не ответил на %1 за %2 с.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3093"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>Другие узлы Cyphal на шине: %1.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="3121"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>Подключено к %1: найден %n привод.</numerusform>
            <numerusform>Подключено к %1: найдено %n привода.</numerusform>
            <numerusform>Подключено к %1: найдено %n приводов.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3129"/>
        <source>node %1 (%2)</source>
        <translation>узел %1 (%2)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3132"/>
        <source>Actuator fault</source>
        <translation>Авария привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3133"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>Эти приводы сообщают об аварии (is_fault = 1): %1.

Проверки на них нельзя запускать, пока авария не устранена.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3145"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>Привод %1 (узел %2) появился на шине и сообщает об аварии.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3148"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>Привод %1 (узел %2) появился на шине.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3223"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3274"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>Привод (узел %1) перестал отправлять heartbeat.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3290"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод %1 (узел %2) перестал отвечать после записи регистров; ожидание его перезапуска...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3311"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>Привод %1 (узел %2) перестал отправлять heartbeat. Соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3320"/>
        <source>Connection lost</source>
        <translation>Связь потеряна</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3335"/>
        <source>Actuator node %1 is back.</source>
        <translation>Привод (узел %1) снова на связи.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3460"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3495"/>
        <source>actuator</source>
        <translation>привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3497"/>
        <source>torque sensor</source>
        <translation>датчик момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3499"/>
        <source>brake</source>
        <translation>тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3503"/>
        <source>Actuator and all the testbench devices are connected</source>
        <translation>Привод и все устройства стенда подключены</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3504"/>
        <source>You can start any test you want</source>
        <translation>Можно запускать любую проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3505"/>
        <source>You also can view previous results</source>
        <translation>Также можно просмотреть предыдущие результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3508"/>
        <source>Testbench is not fully ready</source>
        <translation>Стенд готов не полностью</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3510"/>
        <source>These devices are not connected: %1</source>
        <translation>Не подключены устройства: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3512"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>Проверьте физическое подключение или настройте устройства в окне «Параметры»</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3586"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>Подключитесь к приводу, чтобы повторить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3595"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>Просмотр результатов проверок этого типа пока недоступен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3601"/>
        <source>Connect to the actuator to start a new test.</source>
        <translation>Подключитесь к приводу, чтобы начать новую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3632"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Отработка траектории». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3641"/>
        <source>A Frequency Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Частотная характеристика». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3652"/>
        <source>Stopping the test before closing...</source>
        <translation>Остановка проверки перед закрытием...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3653"/>
        <source>Stopping Live Test before closing...</source>
        <translation>Остановка Live Test перед закрытием...</translation>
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
        <location filename="../ui/preferences_dialog.ui" line="691"/>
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
        <location filename="../ui/preferences_dialog.cpp" line="255"/>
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
        <location filename="../ui/preferences_dialog.ui" line="626"/>
        <source>Storage</source>
        <translation>Хранение</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="643"/>
        <source>recent_tests folder:</source>
        <translation>Папка recent_tests:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="655"/>
        <source>Default location</source>
        <translation>Расположение по умолчанию</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="662"/>
        <source>Browse...</source>
        <translation>Обзор...</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="671"/>
        <source>Ask for confirmation before deleting a test</source>
        <translation>Запрашивать подтверждение перед удалением проверки</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="678"/>
        <source>Test data logging rate:</source>
        <translation>Частота записи данных проверки:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="694"/>
        <source>How often test data is written to the result files. 1000 Hz keeps every sample.</source>
        <translation>Как часто данные проверки пишутся в файлы результатов. При 1000 Гц сохраняется каждый отсчёт.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="717"/>
        <source>Safety</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="734"/>
        <source>Maximum stator temperature:</source>
        <translation>Максимальная температура статора:</translation>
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
        <translation>Идущая проверка прерывается, если температура двигателя превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="763"/>
        <source>Maximum MCU temperature:</source>
        <translation>Максимальная температура MCU:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="785"/>
        <source>A running test is aborted when the controller temperature exceeds this value.</source>
        <translation>Идущая проверка прерывается, если температура контроллера превысит это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="792"/>
        <source>Long test warning:</source>
        <translation>Предупреждение о долгой проверке:</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="805"/>
        <source> min</source>
        <translation> мин</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.ui" line="808"/>
        <source>Bandwidth asks for confirmation when its estimated duration exceeds this.</source>
        <translation>Bandwidth запрашивает подтверждение, если расчётная длительность превышает это значение.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="209"/>
        <source>Not selected</source>
        <translation>Не выбран</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="217"/>
        <source>%1 (down)</source>
        <translation>%1 (выключен)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="226"/>
        <source>%1 (not found)</source>
        <translation>%1 (не найден)</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="228"/>
        <source>This interface is not present in the system right now.</source>
        <translation>Сейчас этого интерфейса нет в системе.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="239"/>
        <source>Select the recent_tests folder</source>
        <translation>Выберите папку recent_tests</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="247"/>
        <source>System</source>
        <translation>Системный</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="249"/>
        <source>Disconnect to change.</source>
        <translation>Отключитесь, чтобы изменить.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="261"/>
        <source>No CAN interface has been used yet.</source>
        <translation>CAN-интерфейс ещё не использовался.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="263"/>
        <source>Last used: %1, node ID %2.</source>
        <translation>Последнее подключение: %1, Node ID %2.</translation>
    </message>
    <message>
        <location filename="../ui/preferences_dialog.cpp" line="266"/>
        <source>Last used: %1.</source>
        <translation>Последнее подключение: %1.</translation>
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
        <location filename="../ui/result_plot_controller.cpp" line="300"/>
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
        <location filename="../ui/result_plot_controller.cpp" line="341"/>
        <source>There is nothing to save.</source>
        <translation>Сохранять нечего.</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="348"/>
        <location filename="../ui/result_plot_controller.cpp" line="413"/>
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
        <location filename="../ui/results_card_controller.cpp" line="121"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="123"/>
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
        <location filename="../ui/results_card_controller.cpp" line="203"/>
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
        <location filename="../ui/results_card_controller.cpp" line="215"/>
        <source>This test has no %1 data.</source>
        <translation>В этой проверке нет данных: %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="284"/>
        <source>The recording of this test is not loaded.</source>
        <translation>Запись этой проверки не загружена.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="293"/>
        <source>Could not create the folder %1.</source>
        <translation>Не удалось создать папку %1.</translation>
    </message>
</context>
<context>
    <name>SafetyMonitor</name>
    <message>
        <location filename="../control/safety_monitor.cpp" line="20"/>
        <source>%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.</source>
        <translation>Температура (%1) %2 °C превысила предел %3 °C, заданный в Preferences.</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="51"/>
        <source>The actuator reports a fault (is_fault = 1). Clear the fault before starting.</source>
        <translation>Привод сообщает об аварии (is_fault = 1). Сбросьте аварию перед запуском.</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="55"/>
        <location filename="../control/safety_monitor.cpp" line="76"/>
        <source>Stator</source>
        <translation>статор</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="57"/>
        <location filename="../control/safety_monitor.cpp" line="80"/>
        <source>Microcontroller</source>
        <translation>микроконтроллер</translation>
    </message>
    <message>
        <location filename="../control/safety_monitor.cpp" line="70"/>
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
    <name>TrajRespSession</name>
    <message>
        <location filename="../control/traj_response_session.cpp" line="134"/>
        <source>Reading the actuator registers...</source>
        <translation>Чтение регистров привода...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="176"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="208"/>
        <source>The actuator came back from its restart without the written values of %1.</source>
        <translation>После перезапуска привод не сохранил записанные значения: %1.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="235"/>
        <source>Writing %1...</source>
        <translation>Запись %1...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="244"/>
        <source>Enabling the actuator...</source>
        <translation>Включение привода...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="291"/>
        <source>Waiting for the actuator...</source>
        <translation>Ожидание привода...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="315"/>
        <source>The actuator went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод перестал отвечать после записи регистров; ожидание перезапуска...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="329"/>
        <source>The actuator is back; checking the registers...</source>
        <translation>Привод снова на связи; проверка регистров...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="338"/>
        <source>The actuator did not come back within %1 s after the register write.</source>
        <translation>Привод не вернулся на связь в течение %1 с после записи регистров.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="391"/>
        <source>Releasing the actuator...</source>
        <translation>Снятие задания с привода...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="405"/>
        <source>Restoring the registers...</source>
        <translation>Восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="430"/>
        <source>Restoring the registers again...</source>
        <translation>Повторное восстановление регистров...</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="444"/>
        <source>%1

Values before the test: %2.</source>
        <translation>%1

Значения до проверки: %2.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="495"/>
        <source>The connection to the actuator was closed.</source>
        <translation>Соединение с приводом закрыто.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="499"/>
        <source>The original registers were sent but not confirmed.</source>
        <translation>Исходные значения регистров отправлены, но привод не подтвердил запись.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="525"/>
        <source>Could not write the registers: %1</source>
        <translation>Не удалось записать регистры: %1</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="539"/>
        <source>The actuator could not be enabled (is_on): %1

If the actuator is not calibrated, calibrate it in VBDriveWizard first.</source>
        <translation>Не удалось включить привод (is_on): %1

Если привод не откалиброван, сначала откалибруйте его в VBDriveWizard.</translation>
    </message>
    <message>
        <location filename="../control/traj_response_session.cpp" line="568"/>
        <source>Could not disable the actuator (is_on): %1</source>
        <translation>Не удалось выключить привод (is_on): %1</translation>
    </message>
</context>
<context>
    <name>TransientLoader</name>
    <message>
        <location filename="../ui/transient_loader.cpp" line="32"/>
        <source>This test has no %1.</source>
        <translation>В этой проверке нет файла %1.</translation>
    </message>
    <message>
        <location filename="../ui/transient_loader.cpp" line="36"/>
        <source>%1 could not be read.</source>
        <translation>Не удалось прочитать %1.</translation>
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
        <source>First brake voltage</source>
        <translation>Начальное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="40"/>
        <source>Last brake voltage</source>
        <translation>Конечное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="42"/>
        <source>Brake voltage step</source>
        <translation>Шаг напряжения тормоза</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="44"/>
        <source>Reference velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="46"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="47"/>
        <source>Reference value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="48"/>
        <source>Trajectory form</source>
        <translation>Форма траектории</translation>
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
        <translation>Kp контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="54"/>
        <source>Current loop Kd</source>
        <translation>Kd контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="55"/>
        <source>Current loop Ki</source>
        <translation>Ki контура тока</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="56"/>
        <source>Torque constant</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="57"/>
        <location filename="../ui/metric_names.cpp" line="63"/>
        <source>Torque constant (CW)</source>
        <translation>Моментная постоянная (по часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="59"/>
        <location filename="../ui/metric_names.cpp" line="65"/>
        <source>Torque constant (CCW)</source>
        <translation>Моментная постоянная (против часовой)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="61"/>
        <location filename="../ui/metric_names.cpp" line="67"/>
        <source>Torque constant (mean)</source>
        <translation>Моментная постоянная (среднее)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="69"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="70"/>
        <source>Resonant peak</source>
        <translation>Резонансный пик</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="71"/>
        <source>Resonant frequency</source>
        <translation>Резонансная частота</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="73"/>
        <source>Phase margin</source>
        <translation>Запас по фазе</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="74"/>
        <location filename="../ui/metric_names.cpp" line="75"/>
        <source>Frequency at -90°</source>
        <translation>Частота при -90°</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="77"/>
        <source>Best Kp</source>
        <translation>Лучший Kp</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="78"/>
        <source>Best Kd</source>
        <translation>Лучший Kd</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="79"/>
        <source>Best bandwidth</source>
        <translation>Наибольшая полоса пропускания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="80"/>
        <source>Overshoot</source>
        <translation>Перерегулирование</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="81"/>
        <source>Rise time</source>
        <translation>Время нарастания</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="82"/>
        <source>Settling time</source>
        <translation>Время регулирования</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="83"/>
        <source>Steady-state value</source>
        <translation>Установившееся значение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="85"/>
        <source>Steady-state error</source>
        <translation>Установившаяся ошибка</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="87"/>
        <source>Peak</source>
        <translation>Максимум</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="88"/>
        <source>Peak time</source>
        <translation>Время достижения максимума</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="89"/>
        <source>Amplitude ratio</source>
        <translation>Отношение амплитуд</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="90"/>
        <source>Phase lag</source>
        <translation>Фазовый сдвиг</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="91"/>
        <source>Time lag</source>
        <translation>Запаздывание</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="93"/>
        <source>Velocity error</source>
        <translation>Ошибка по скорости</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="95"/>
        <location filename="../ui/metric_names.cpp" line="97"/>
        <source>No-load speed</source>
        <translation>Скорость холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="99"/>
        <source>No-load current</source>
        <translation>Ток холостого хода</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="100"/>
        <source>Rated speed</source>
        <translation>Номинальная скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="101"/>
        <source>Rated torque</source>
        <translation>Номинальный момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="102"/>
        <source>Rated current</source>
        <translation>Номинальный ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="103"/>
        <source>Rated power</source>
        <translation>Номинальная мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="104"/>
        <source>Max efficiency</source>
        <translation>Максимальный КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="105"/>
        <location filename="../ui/metric_names.cpp" line="107"/>
        <source>Max mechanical power</source>
        <translation>Максимальная механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="108"/>
        <source>Stall torque</source>
        <translation>Момент стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="109"/>
        <source>Stall current</source>
        <translation>Ток стопорения</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="110"/>
        <source>Efficiency</source>
        <translation>КПД</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="111"/>
        <source>Heat losses</source>
        <translation>Тепловые потери</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="112"/>
        <source>Mechanical power</source>
        <translation>Механическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="113"/>
        <source>Electric power</source>
        <translation>Электрическая мощность</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="114"/>
        <location filename="../ui/metric_names.cpp" line="275"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="115"/>
        <location filename="../ui/metric_names.cpp" line="273"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="116"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="117"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="118"/>
        <source>Interrupted</source>
        <translation>Прервана</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="269"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="271"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="293"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="295"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../ui/metric_names.cpp" line="297"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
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
        <location filename="../ui/plot_export.cpp" line="94"/>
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
        <location filename="../ui/traj_resp_view.cpp" line="58"/>
        <location filename="../ui/traj_resp_view.cpp" line="293"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="60"/>
        <location filename="../ui/traj_resp_view.cpp" line="303"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="62"/>
        <location filename="../ui/traj_resp_view.cpp" line="313"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="64"/>
        <source>Temperature</source>
        <translation>Температура</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="66"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="94"/>
        <source>Transient Response</source>
        <translation>Переходный процесс</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="146"/>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation>Файл %1 записан в формате, неизвестном этой версии программы (schema_version %2, ожидается %3). Показаны значения, которые удалось прочитать; часть из них может отсутствовать.</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="154"/>
        <source>missing</source>
        <translation>отсутствует</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="277"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="295"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="305"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="315"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="319"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="321"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="326"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="328"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="357"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/traj_resp_view.cpp" line="368"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
</context>
</TS>
