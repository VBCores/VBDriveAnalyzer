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
        <location filename="../transport/cyphal_bridge.cpp" line="136"/>
        <source>The Cyphal stack reported an internal error.</source>
        <translation>Стек Cyphal сообщил о внутренней ошибке.</translation>
    </message>
    <message>
        <location filename="../transport/cyphal_bridge.cpp" line="154"/>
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
    <name>LivePlotController</name>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="129"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="156"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="158"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="160"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="162"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="164"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="166"/>
        <source>Bus current</source>
        <translation>Ток шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="168"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="170"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="181"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="192"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="194"/>
        <location filename="../ui/live_plot_controller.cpp" line="200"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="198"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="203"/>
        <source>Current, A</source>
        <translation>Ток, А</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="205"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="207"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/live_plot_controller.cpp" line="653"/>
        <location filename="../ui/live_plot_controller.cpp" line="669"/>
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
        <location filename="../ui/live_plot_controller.cpp" line="676"/>
        <location filename="../ui/live_plot_controller.cpp" line="719"/>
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
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4194"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4196"/>
        <source>VBDrive Analyzer</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="36"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4197"/>
        <source>v0.0.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="60"/>
        <location filename="../mainwindow.cpp" line="2390"/>
        <location filename="../mainwindow.cpp" line="2947"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4198"/>
        <source>Connect</source>
        <translation>Подключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="74"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4199"/>
        <source>Node ID:</source>
        <translation type="unfinished">Node ID:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="91"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4200"/>
        <source>VBDrive 4310R10</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="105"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4201"/>
        <source>Bus Voltage:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="112"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4202"/>
        <source>24.1 V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="126"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4203"/>
        <source>Motor Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="133"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4204"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;28 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="147"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4205"/>
        <source>MCU Temp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="154"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4206"/>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;45 &amp;deg;C&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="168"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4207"/>
        <source>k_t:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="175"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4208"/>
        <source>0.73</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="195"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4209"/>
        <source>Preferences</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Select test</source>
        <translation type="vanished">Выберите проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="221"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4211"/>
        <source>&lt;Select test&gt;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="226"/>
        <location filename="../mainwindow.cpp" line="468"/>
        <location filename="../mainwindow.cpp" line="1181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4212"/>
        <source>Live Test</source>
        <translation>Живой тест</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="231"/>
        <location filename="../mainwindow.ui" line="283"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4213"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4222"/>
        <source>Get k_t</source>
        <translation>Получение k_t</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="236"/>
        <location filename="../mainwindow.ui" line="288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4223"/>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="241"/>
        <location filename="../mainwindow.ui" line="293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4215"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4224"/>
        <source>Bandwidth</source>
        <translation>Полоса пропускания</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="246"/>
        <location filename="../mainwindow.ui" line="298"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4216"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4225"/>
        <source>Frequency Response</source>
        <translation>Частотная характеристика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="251"/>
        <location filename="../mainwindow.ui" line="303"/>
        <location filename="../mainwindow.cpp" line="1519"/>
        <location filename="../mainwindow.cpp" line="1688"/>
        <location filename="../mainwindow.cpp" line="1704"/>
        <location filename="../mainwindow.cpp" line="1711"/>
        <location filename="../mainwindow.cpp" line="1774"/>
        <location filename="../mainwindow.cpp" line="3028"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4217"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4226"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="259"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4219"/>
        <source>NEW TEST</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="275"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4221"/>
        <source>RECENT RESULTS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4231"/>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="317"/>
        <location filename="../mainwindow.ui" line="436"/>
        <location filename="../mainwindow.ui" line="904"/>
        <location filename="../mainwindow.ui" line="1073"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4230"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4237"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4263"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4269"/>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="322"/>
        <location filename="../mainwindow.ui" line="456"/>
        <location filename="../mainwindow.ui" line="930"/>
        <location filename="../mainwindow.ui" line="1093"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4229"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4238"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4264"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4270"/>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4233"/>
        <source>Step Response</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="385"/>
        <location filename="../mainwindow.ui" line="840"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4234"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4261"/>
        <source>x</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4235"/>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="416"/>
        <location filename="../mainwindow.ui" line="1779"/>
        <location filename="../mainwindow.ui" line="2306"/>
        <location filename="../mainwindow.ui" line="3855"/>
        <location filename="../mainwindow.ui" line="4388"/>
        <location filename="../mainwindow.ui" line="5045"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4236"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4332"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4366"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4469"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4505"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4547"/>
        <source>Test Name</source>
        <translation>Имя проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="476"/>
        <location filename="../mainwindow.ui" line="960"/>
        <location filename="../mainwindow.ui" line="1123"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4239"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4265"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4271"/>
        <source>Comment:</source>
        <translation>Комментарий:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="483"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4240"/>
        <source>text</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="516"/>
        <location filename="../mainwindow.ui" line="1181"/>
        <location filename="../mainwindow.ui" line="1580"/>
        <location filename="../mainwindow.ui" line="2196"/>
        <location filename="../mainwindow.ui" line="3793"/>
        <location filename="../mainwindow.ui" line="4306"/>
        <location filename="../mainwindow.ui" line="4833"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4242"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4273"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4318"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4359"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4466"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4500"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4536"/>
        <source>Conditions</source>
        <translation>Условия</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2350"/>
        <location filename="../mainwindow.ui" line="3174"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4370"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4420"/>
        <source>Frequency</source>
        <translation>Частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2389"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4373"/>
        <source>Square</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="557"/>
        <location filename="../mainwindow.ui" line="1233"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4243"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4282"/>
        <source>Numerical Results</source>
        <translation>Численные результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="585"/>
        <location filename="../mainwindow.ui" line="1294"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4245"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4291"/>
        <source>Plot Type:</source>
        <translation>Тип графика:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1308"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4292"/>
        <source>Bode</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4293"/>
        <source>Sine 1 Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1318"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4294"/>
        <source>Sine 3 Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1323"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4295"/>
        <source>Sine 5 Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1328"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4296"/>
        <source>Sine 7 Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1333"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4297"/>
        <source>Sine 9 Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="609"/>
        <location filename="../mainwindow.ui" line="1360"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4246"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4299"/>
        <source>Data:</source>
        <translation>Данные:</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1374"/>
        <location filename="../mainwindow.ui" line="1668"/>
        <location filename="../mainwindow.ui" line="2084"/>
        <location filename="../mainwindow.ui" line="2441"/>
        <location filename="../mainwindow.ui" line="2743"/>
        <location filename="../mainwindow.ui" line="2936"/>
        <location filename="../mainwindow.ui" line="3281"/>
        <location filename="../mainwindow.ui" line="3580"/>
        <location filename="../mainwindow.ui" line="4189"/>
        <location filename="../mainwindow.ui" line="4721"/>
        <location filename="../mainwindow.ui" line="5058"/>
        <location filename="../mainwindow.ui" line="5553"/>
        <location filename="../mainwindow.cpp" line="174"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4300"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4324"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4352"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4378"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4397"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4409"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4426"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4444"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4492"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4529"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4549"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4581"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1379"/>
        <location filename="../mainwindow.ui" line="1682"/>
        <location filename="../mainwindow.ui" line="2089"/>
        <location filename="../mainwindow.ui" line="2455"/>
        <location filename="../mainwindow.ui" line="2748"/>
        <location filename="../mainwindow.ui" line="2969"/>
        <location filename="../mainwindow.ui" line="3274"/>
        <location filename="../mainwindow.ui" line="3585"/>
        <location filename="../mainwindow.ui" line="4194"/>
        <location filename="../mainwindow.ui" line="4726"/>
        <location filename="../mainwindow.ui" line="5072"/>
        <location filename="../mainwindow.ui" line="5558"/>
        <location filename="../mainwindow.cpp" line="176"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4301"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4326"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4353"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4380"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4398"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4411"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4425"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4445"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4493"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4530"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4551"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4582"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1384"/>
        <location filename="../mainwindow.ui" line="1689"/>
        <location filename="../mainwindow.ui" line="2094"/>
        <location filename="../mainwindow.ui" line="2462"/>
        <location filename="../mainwindow.ui" line="2753"/>
        <location filename="../mainwindow.ui" line="3002"/>
        <location filename="../mainwindow.ui" line="3267"/>
        <location filename="../mainwindow.ui" line="3590"/>
        <location filename="../mainwindow.ui" line="4199"/>
        <location filename="../mainwindow.ui" line="4731"/>
        <location filename="../mainwindow.ui" line="5079"/>
        <location filename="../mainwindow.ui" line="5563"/>
        <location filename="../mainwindow.cpp" line="178"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4302"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4327"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4354"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4381"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4399"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4413"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4424"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4446"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4494"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4531"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4552"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4583"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1389"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4303"/>
        <source>Temperature</source>
        <translation type="unfinished">Температура</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1394"/>
        <location filename="../mainwindow.cpp" line="188"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4304"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="753"/>
        <location filename="../mainwindow.cpp" line="2214"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4255"/>
        <source>Run Again</source>
        <translation>Повторить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="760"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4256"/>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="767"/>
        <location filename="../mainwindow.ui" line="1415"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4257"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4306"/>
        <source>Save As…</source>
        <translation>Сохранить как…</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="787"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4258"/>
        <source>Write k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="820"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4260"/>
        <source>COMPARE · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="874"/>
        <location filename="../mainwindow.ui" line="1209"/>
        <location filename="../mainwindow.ui" line="1261"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4262"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4277"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4286"/>
        <source>Test 1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="973"/>
        <location filename="../mainwindow.ui" line="1136"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4266"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4272"/>
        <source>TextLabel</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1010"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4267"/>
        <source>VS</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1043"/>
        <location filename="../mainwindow.ui" line="1214"/>
        <location filename="../mainwindow.ui" line="1266"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4268"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4279"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4288"/>
        <source>Test 2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1204"/>
        <location filename="../mainwindow.ui" line="1256"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4275"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4284"/>
        <source>Metric</source>
        <translation>Параметр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1219"/>
        <location filename="../mainwindow.ui" line="1271"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4281"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4290"/>
        <source>Difference</source>
        <translation>Разница</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1567"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4317"/>
        <source>NEW TEST · FREQUENCY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1604"/>
        <location filename="../mainwindow.ui" line="1623"/>
        <location filename="../mainwindow.ui" line="1725"/>
        <location filename="../mainwindow.ui" line="2250"/>
        <location filename="../mainwindow.ui" line="3181"/>
        <location filename="../mainwindow.ui" line="4919"/>
        <location filename="../mainwindow.ui" line="4994"/>
        <location filename="../mainwindow.ui" line="5181"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4319"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4320"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4330"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4362"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4421"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4539"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4544"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4559"/>
        <source> Hz</source>
        <translation type="unfinished"> Гц</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1648"/>
        <location filename="../mainwindow.ui" line="2313"/>
        <location filename="../mainwindow.ui" line="3141"/>
        <location filename="../mainwindow.ui" line="5168"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4321"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4367"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4558"/>
        <source>Amplitude</source>
        <translation>Амплитуда</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1655"/>
        <location filename="../mainwindow.ui" line="2299"/>
        <location filename="../mainwindow.ui" line="3935"/>
        <location filename="../mainwindow.ui" line="4470"/>
        <location filename="../mainwindow.ui" line="4889"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4322"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4365"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4474"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4511"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4537"/>
        <source>Comment</source>
        <translation>Комментарий</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1662"/>
        <location filename="../mainwindow.ui" line="2435"/>
        <location filename="../mainwindow.ui" line="5052"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4323"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4377"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4548"/>
        <source>Reference Value</source>
        <translation>Задающее воздействие</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1675"/>
        <location filename="../mainwindow.ui" line="2448"/>
        <location filename="../mainwindow.ui" line="5065"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4325"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4379"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4550"/>
        <source>Position + Velocity</source>
        <translation>Положение + скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1705"/>
        <location filename="../mainwindow.ui" line="2243"/>
        <location filename="../mainwindow.ui" line="3035"/>
        <location filename="../mainwindow.ui" line="3207"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4328"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4361"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4415"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4422"/>
        <source>Kp</source>
        <translation type="unfinished">Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1718"/>
        <location filename="../mainwindow.ui" line="2320"/>
        <location filename="../mainwindow.ui" line="3065"/>
        <location filename="../mainwindow.ui" line="3237"/>
        <location filename="../mainwindow.ui" line="4463"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4329"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4368"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4416"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4423"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4510"/>
        <source>Kd</source>
        <translation type="unfinished">Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1760"/>
        <location filename="../mainwindow.ui" line="2416"/>
        <location filename="../mainwindow.ui" line="2943"/>
        <location filename="../mainwindow.ui" line="3148"/>
        <location filename="../mainwindow.ui" line="5019"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4331"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4376"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4410"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4419"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4545"/>
        <source> rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1808"/>
        <location filename="../mainwindow.ui" line="5132"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4333"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4556"/>
        <source>First Frequency</source>
        <translation>Начальная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1821"/>
        <location filename="../mainwindow.ui" line="2853"/>
        <location filename="../mainwindow.ui" line="3868"/>
        <location filename="../mainwindow.ui" line="4330"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4334"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4404"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4470"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4501"/>
        <source>Step</source>
        <translation>Ступенька</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1834"/>
        <location filename="../mainwindow.ui" line="4906"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4335"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4538"/>
        <source>Last Frequency</source>
        <translation>Конечная частота</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1884"/>
        <location filename="../mainwindow.ui" line="2560"/>
        <location filename="../mainwindow.ui" line="3989"/>
        <location filename="../mainwindow.ui" line="4521"/>
        <location filename="../mainwindow.ui" line="5288"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4336"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4383"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4476"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4513"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4561"/>
        <source>Running Test...</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1934"/>
        <location filename="../mainwindow.ui" line="5336"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4337"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4562"/>
        <source>Current Frequency:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1941"/>
        <location filename="../mainwindow.ui" line="4046"/>
        <location filename="../mainwindow.ui" line="4578"/>
        <location filename="../mainwindow.ui" line="5343"/>
        <location filename="../mainwindow.ui" line="5374"/>
        <location filename="../mainwindow.ui" line="5398"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4338"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4478"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4563"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4566"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4568"/>
        <source>1.0</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1951"/>
        <location filename="../mainwindow.ui" line="5353"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4339"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4564"/>
        <source>Hz</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1965"/>
        <location filename="../mainwindow.ui" line="2661"/>
        <location filename="../mainwindow.ui" line="4070"/>
        <location filename="../mainwindow.ui" line="4602"/>
        <location filename="../mainwindow.ui" line="5448"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4341"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4390"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4481"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4518"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4572"/>
        <source>Position:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1972"/>
        <location filename="../mainwindow.ui" line="2630"/>
        <location filename="../mainwindow.ui" line="4077"/>
        <location filename="../mainwindow.ui" line="4609"/>
        <location filename="../mainwindow.ui" line="5496"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4342"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4386"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4482"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4519"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4578"/>
        <source>1.23</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1982"/>
        <location filename="../mainwindow.ui" line="2654"/>
        <location filename="../mainwindow.ui" line="4087"/>
        <location filename="../mainwindow.ui" line="4619"/>
        <location filename="../mainwindow.ui" line="5455"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4343"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4389"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4483"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4520"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4573"/>
        <source>rad</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1989"/>
        <location filename="../mainwindow.ui" line="2668"/>
        <location filename="../mainwindow.ui" line="4094"/>
        <location filename="../mainwindow.ui" line="4626"/>
        <location filename="../mainwindow.ui" line="5441"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4344"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4391"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4484"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4521"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4571"/>
        <source>Velocity:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1996"/>
        <location filename="../mainwindow.ui" line="2610"/>
        <location filename="../mainwindow.ui" line="4101"/>
        <location filename="../mainwindow.ui" line="4633"/>
        <location filename="../mainwindow.ui" line="5462"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4345"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4384"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4485"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4522"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4574"/>
        <source>5.1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2006"/>
        <location filename="../mainwindow.ui" line="2640"/>
        <location filename="../mainwindow.ui" line="4111"/>
        <location filename="../mainwindow.ui" line="4643"/>
        <location filename="../mainwindow.ui" line="5434"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4346"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4387"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4523"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4570"/>
        <source>rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2013"/>
        <location filename="../mainwindow.ui" line="2675"/>
        <location filename="../mainwindow.ui" line="4118"/>
        <location filename="../mainwindow.ui" line="4650"/>
        <location filename="../mainwindow.ui" line="5489"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4347"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4392"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4487"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4524"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4577"/>
        <source>Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2020"/>
        <location filename="../mainwindow.ui" line="2620"/>
        <location filename="../mainwindow.ui" line="4125"/>
        <location filename="../mainwindow.ui" line="4657"/>
        <location filename="../mainwindow.ui" line="5472"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4348"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4385"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4488"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4525"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4575"/>
        <source>0.4</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2030"/>
        <location filename="../mainwindow.ui" line="2682"/>
        <location filename="../mainwindow.ui" line="4056"/>
        <location filename="../mainwindow.ui" line="4135"/>
        <location filename="../mainwindow.ui" line="4667"/>
        <location filename="../mainwindow.ui" line="5482"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4349"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4393"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4479"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4489"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4526"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4576"/>
        <source>N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2063"/>
        <location filename="../mainwindow.ui" line="2722"/>
        <location filename="../mainwindow.ui" line="3559"/>
        <location filename="../mainwindow.ui" line="4168"/>
        <location filename="../mainwindow.ui" line="4700"/>
        <location filename="../mainwindow.ui" line="5532"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4351"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4443"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4491"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4528"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4580"/>
        <source>Live Signal</source>
        <translation>Отображаемый сигнал</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2149"/>
        <location filename="../mainwindow.ui" line="2808"/>
        <location filename="../mainwindow.ui" line="4259"/>
        <location filename="../mainwindow.ui" line="4786"/>
        <location filename="../mainwindow.ui" line="5618"/>
        <location filename="../mainwindow.cpp" line="1824"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4356"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4401"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4497"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4533"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4585"/>
        <source>Run Test</source>
        <translation>Запустить</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2183"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4358"/>
        <source>NEW TEST · TRAJECTORY RESPONSE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2220"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4360"/>
        <source>Periods</source>
        <translation>Число периодов</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2285"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4363"/>
        <source>k_t</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2292"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4364"/>
        <source>I_Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2343"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4369"/>
        <source>I_Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2357"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4371"/>
        <source>I_Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2383"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4372"/>
        <source>Trajectory Form</source>
        <translation>Форма траектории</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4374"/>
        <source>Sine</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2403"/>
        <location filename="../mainwindow.ui" line="2877"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4375"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4407"/>
        <source>Triangle</source>
        <translation>Треугольник</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2504"/>
        <location filename="../mainwindow.ui" line="3409"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4382"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4434"/>
        <source> N·m/A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2832"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4403"/>
        <source>Trajectory</source>
        <translation>Траектория</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2863"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4405"/>
        <source>Sin</source>
        <translation>Синус</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2870"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4406"/>
        <source>Meander</source>
        <translation>Меандр</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2909"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4408"/>
        <source>Step Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="2976"/>
        <location filename="../mainwindow.ui" line="4340"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4412"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4502"/>
        <source> rad/s</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3009"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4414"/>
        <source> N·m</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3117"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4417"/>
        <source>Trajectory Targets</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3291"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4427"/>
        <source>+derivative</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3305"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4428"/>
        <source>Brake</source>
        <translation>Тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4429"/>
        <source>Voltage</source>
        <translation>Напряжение</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3324"/>
        <location filename="../mainwindow.ui" line="4359"/>
        <location filename="../mainwindow.ui" line="4425"/>
        <location filename="../mainwindow.ui" line="4444"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4430"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4503"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4508"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4509"/>
        <source> V</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3368"/>
        <location filename="../mainwindow.cpp" line="1197"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4431"/>
        <source>Run</source>
        <translation>Пуск</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3390"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4432"/>
        <source>Registers</source>
        <translation>Регистры</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3396"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4433"/>
        <source>Torque const</source>
        <translation>Моментная постоянная</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3428"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4435"/>
        <source>Current Kp</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4436"/>
        <source>Current Ki</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3486"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4437"/>
        <source>Current Kd</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3515"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4438"/>
        <source>Write</source>
        <translation>Записать</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3522"/>
        <location filename="../mainwindow.ui" line="3529"/>
        <location filename="../mainwindow.ui" line="3536"/>
        <location filename="../mainwindow.ui" line="3543"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4439"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4440"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4441"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4442"/>
        <source>arrow</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3595"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4447"/>
        <source>Ext Velocity</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3600"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4448"/>
        <source>Ext Torque</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3605"/>
        <location filename="../mainwindow.ui" line="4204"/>
        <location filename="../mainwindow.cpp" line="186"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4449"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4495"/>
        <source>Motor Temp</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3627"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4452"/>
        <source>Play/Pause Plot Data</source>
        <translation>Пауза/продолжить отрисовку</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="1436"/>
        <location filename="../mainwindow.ui" line="3647"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4307"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4455"/>
        <source>Save Plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="667"/>
        <location filename="../mainwindow.ui" line="1463"/>
        <location filename="../mainwindow.ui" line="3674"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4247"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4308"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4456"/>
        <source>X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="674"/>
        <location filename="../mainwindow.ui" line="695"/>
        <location filename="../mainwindow.ui" line="716"/>
        <location filename="../mainwindow.ui" line="737"/>
        <location filename="../mainwindow.ui" line="1470"/>
        <location filename="../mainwindow.ui" line="1491"/>
        <location filename="../mainwindow.ui" line="1512"/>
        <location filename="../mainwindow.ui" line="1533"/>
        <location filename="../mainwindow.ui" line="3681"/>
        <location filename="../mainwindow.ui" line="3702"/>
        <location filename="../mainwindow.ui" line="3723"/>
        <location filename="../mainwindow.ui" line="3744"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4248"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4250"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4252"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4254"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4309"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4311"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4313"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4315"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4457"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4459"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4461"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4463"/>
        <source>00.00</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="688"/>
        <location filename="../mainwindow.ui" line="1484"/>
        <location filename="../mainwindow.ui" line="3695"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4249"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4310"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4458"/>
        <source>Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="709"/>
        <location filename="../mainwindow.ui" line="1505"/>
        <location filename="../mainwindow.ui" line="3716"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4251"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4312"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4460"/>
        <source>Dist X:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="730"/>
        <location filename="../mainwindow.ui" line="1526"/>
        <location filename="../mainwindow.ui" line="3737"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4253"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4314"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4462"/>
        <source>Dist Y:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3780"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4465"/>
        <source>NEW TEST · GET TORQUE CONSTANT</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3823"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4467"/>
        <source>First Torque</source>
        <translation>Начальный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3830"/>
        <location filename="../mainwindow.ui" line="3888"/>
        <location filename="../mainwindow.ui" line="3907"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4468"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4472"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4473"/>
        <source> A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="3881"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4471"/>
        <source>Last Torque</source>
        <translation>Конечный ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4039"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4477"/>
        <source>Current Desired Torque:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4293"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4499"/>
        <source>NEW TEST · PERFORMANCE</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4378"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4504"/>
        <source>Last Ext Current</source>
        <translation>Конечное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4411"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4506"/>
        <source>First Ext Current</source>
        <translation>Начальное напряжение тормоза</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4418"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4507"/>
        <source>Ref Velocity</source>
        <translation>Задающая скорость</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4571"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4514"/>
        <source>External Current:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4588"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4516"/>
        <source>A</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4820"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4535"/>
        <source>NEW TEST · BANDWIDTH</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4938"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4540"/>
        <source>First Kd</source>
        <translation>Начальный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4952"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4542"/>
        <source>First Kp</source>
        <translation>Начальный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="4981"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4543"/>
        <source>Step Kp</source>
        <translation>Шаг Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5038"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4546"/>
        <source>Last Kd</source>
        <translation>Конечный Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5089"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4553"/>
        <source>Last Kp</source>
        <translation>Конечный Kp</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5118"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4554"/>
        <source>Step Frequency</source>
        <translation>Шаг частоты</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5161"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4557"/>
        <source>Step Kd</source>
        <translation>Шаг Kd</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5367"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4565"/>
        <source>Current Kp:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5391"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4567"/>
        <source>Current Kd:</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5653"/>
        <location filename="../mainwindow.cpp" line="2896"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4586"/>
        <source>No actuator connected</source>
        <translation>Привод не подключён</translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5676"/>
        <location filename="../mainwindow.cpp" line="2898"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4587"/>
        <source>Press the Connect button in the top-left corner to start a new test</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.ui" line="5699"/>
        <location filename="../mainwindow.cpp" line="2899"/>
        <location filename="../build/VBDriveAnalyzer_autogen/include/ui_mainwindow.h" line="4588"/>
        <source>You can still view previous results</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="180"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="182"/>
        <source>Velocity (DYN-200)</source>
        <translation>Скорость (DYN-200)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="184"/>
        <source>Current</source>
        <translation>Ток</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="471"/>
        <source>Live Test was stopped: %1</source>
        <translation>Live Test остановлен: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="475"/>
        <source>Live Test stopped</source>
        <translation>Live Test остановлен</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="492"/>
        <source>Saving plots is not available yet.</source>
        <translation>Сохранение графиков пока недоступно.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="503"/>
        <location filename="../mainwindow.cpp" line="2249"/>
        <source>No file was selected.</source>
        <translation>Файл не выбран.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="527"/>
        <location filename="../mainwindow.cpp" line="2256"/>
        <source>Saved to %1.</source>
        <translation>Сохранено в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="529"/>
        <location filename="../mainwindow.cpp" line="2235"/>
        <location filename="../mainwindow.cpp" line="2258"/>
        <source>Save plot</source>
        <translation>Сохранение графика</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="778"/>
        <location filename="../mainwindow.cpp" line="2980"/>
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
        <location filename="../mainwindow.cpp" line="1200"/>
        <source>Starting...</source>
        <translation>Запуск...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1203"/>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1206"/>
        <location filename="../mainwindow.cpp" line="1826"/>
        <source>Stopping...</source>
        <translation>Остановка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1299"/>
        <source>No changes to write.</source>
        <translation>Нет изменений для записи.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1304"/>
        <source>Writing %n register(s); Run is unavailable until the actuator has confirmed them.</source>
        <translation>
            <numerusform>Запись %n регистра; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
            <numerusform>Запись %n регистров; Run недоступен, пока привод не подтвердит запись.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1322"/>
        <source>Some registers were not written</source>
        <translation>Часть регистров не записана</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1335"/>
        <source>Registers written.</source>
        <translation>Регистры записаны.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1353"/>
        <source>The brake is not connected: the testbench board does not answer.</source>
        <translation>Тормоз не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1357"/>
        <source>The DYN-200 torque sensor is not connected: the testbench board does not answer.</source>
        <translation>Датчик момента DYN-200 не подключён: плата стенда не отвечает.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1449"/>
        <source>The amplitude must be greater than zero.</source>
        <translation>Амплитуда должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1451"/>
        <source>The frequency must be greater than zero.</source>
        <translation>Частота должна быть больше нуля.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1532"/>
        <source>The actuator sends no telemetry (voltbro.foc.State), so the test would record nothing.</source>
        <translation>Привод не присылает телеметрию (voltbro.foc.State), поэтому проверке нечего записывать.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1538"/>
        <source>The shaft is turning at %1 rad/s. Wait until it stops before starting the test.</source>
        <translation>Вал вращается со скоростью %1 rad/s. Дождитесь остановки вала перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1555"/>
        <source>The shaft is at %1 %2. The position reference starts from zero, so the actuator will move the shaft to zero as the test starts.

Start the test?</source>
        <translation>Вал находится в положении %1 %2. Задание по положению начинается с нуля, поэтому при старте проверки привод переместит вал в ноль.

Запустить проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1598"/>
        <source>%1 h %2 min</source>
        <translation>%1 ч %2 мин</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1599"/>
        <source>%1 min %2 s</source>
        <translation>%1 мин %2 с</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1600"/>
        <source>%1 s</source>
        <translation>%1 с</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="1605"/>
        <source>The test is expected to take about %1, longer than the %n minute(s) set in Preferences.</source>
        <translation>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуту, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минуты, заданного в Preferences.</numerusform>
            <numerusform>Проверка займёт примерно %1 — дольше порога в %n минут, заданного в Preferences.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1609"/>
        <source>Start the test?</source>
        <translation>Начать проверку?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1610"/>
        <source>Continue</source>
        <translation>Продолжить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1622"/>
        <source>Preparing...</source>
        <translation>Подготовка...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1625"/>
        <source>Finishing...</source>
        <translation>Завершение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1672"/>
        <source>Running: period %1/%2</source>
        <translation>Выполняется: период %1/%2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1681"/>
        <source>Cancelled.</source>
        <translation>Отменено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1684"/>
        <source>The test did not start.</source>
        <translation>Проверка не запустилась.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1689"/>
        <source>The test did not start: %1</source>
        <translation>Проверка не запустилась: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1705"/>
        <source>The original values of kt, kp, ki and kd may not have been written back: %1

Check them in the Live Test panel.</source>
        <translation>Исходные значения kt, kp, ki и kd, возможно, не были восстановлены: %1

Проверьте их на панели Live Test.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1717"/>
        <source>Stopped.</source>
        <translation>Остановлено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1718"/>
        <source>Stopped: %1</source>
        <translation>Остановлено: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1724"/>
        <source>Trajectory Response stopped</source>
        <translation>Отработка траектории остановлена</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1726"/>
        <source>The test was stopped before the end.</source>
        <translation>Проверка остановлена до завершения.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1727"/>
        <source>The test was stopped: %1</source>
        <translation>Проверка остановлена: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1728"/>
        <source>Save the data collected so far?</source>
        <translation>Сохранить уже собранные данные?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1732"/>
        <source>Stopped; the data were discarded.</source>
        <translation>Остановлено, данные не сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1752"/>
        <source>Calculating...</source>
        <translation>Расчёт...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1760"/>
        <source>Saving...</source>
        <translation>Сохранение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1773"/>
        <source>The test could not be saved.</source>
        <translation>Не удалось сохранить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1775"/>
        <source>The test could not be saved: %1</source>
        <translation>Не удалось сохранить проверку: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1777"/>
        <source>Done: %1</source>
        <translation>Готово: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1778"/>
        <source>Test saved to %1.</source>
        <translation>Проверка сохранена в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1827"/>
        <source>Stop Test</source>
        <translation>Остановить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1830"/>
        <source>Ready</source>
        <translation>Готово к запуску</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="1883"/>
        <source>Test results</source>
        <translation>Результаты проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2046"/>
        <source>Rename</source>
        <translation>Переименовать</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2047"/>
        <source>Delete</source>
        <translation>Удалить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2064"/>
        <location filename="../mainwindow.cpp" line="2082"/>
        <source>Rename test</source>
        <translation>Переименование проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2065"/>
        <source>New name:</source>
        <translation>Новое имя:</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2092"/>
        <source>Renamed to %1.</source>
        <translation>Переименовано в %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2104"/>
        <location filename="../mainwindow.cpp" line="2126"/>
        <source>Delete test</source>
        <translation>Удаление проверки</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2105"/>
        <source>Delete the test &quot;%1&quot; (%2 %3) with all its files?

The folder is deleted for good, not moved to the trash.</source>
        <translation>Удалить проверку «%1» (%2 %3) со всеми её файлами?

Папка удаляется безвозвратно, без перемещения в корзину.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2124"/>
        <source>Deleted %1.</source>
        <translation>Удалено: %1.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2215"/>
        <source>These values of the original test are outside what the fields allow now and were adjusted:
%1

Check them before running the test.</source>
        <translation>Эти значения исходной проверки выходят за пределы, допустимые сейчас, и были скорректированы:
%1

Проверьте их перед запуском проверки.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2232"/>
        <source>%1 already exists. Overwrite it?</source>
        <translation>%1 уже существует. Перезаписать?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2233"/>
        <source>These files already exist:
%1

Overwrite them?</source>
        <translation>Эти файлы уже существуют:
%1

Перезаписать их?</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2390"/>
        <location filename="../mainwindow.cpp" line="2945"/>
        <source>Disconnect</source>
        <translation>Отключить</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2390"/>
        <location filename="../mainwindow.cpp" line="2946"/>
        <source>Connecting...</source>
        <translation>Подключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2390"/>
        <location filename="../mainwindow.cpp" line="2944"/>
        <source>Disconnecting...</source>
        <translation>Отключение...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2415"/>
        <location filename="../mainwindow.cpp" line="2423"/>
        <location filename="../mainwindow.cpp" line="2486"/>
        <location filename="../mainwindow.cpp" line="2511"/>
        <source>Connection failed</source>
        <translation>Ошибка подключения</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2416"/>
        <source>No CAN interface is selected for the actuator. Choose one in the Preferences window.</source>
        <translation>CAN-интерфейс привода не выбран. Выберите его в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2424"/>
        <source>%1

Check the interface or choose another one in the Preferences window.</source>
        <translation>%1

Проверьте интерфейс или выберите другой в окне «Параметры».</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2431"/>
        <source>Listening for actuators on %1...</source>
        <translation>Поиск приводов на %1...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2455"/>
        <source>Stopping the test before disconnecting...</source>
        <translation>Остановка проверки перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2458"/>
        <source>Stopping Live Test before disconnecting...</source>
        <translation>Остановка Live Test перед отключением...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2470"/>
        <source>Disconnected.</source>
        <translation>Отключено.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2495"/>
        <source>No VBDrive actuator answered on %1 within %2 seconds.</source>
        <translation>Ни один привод VBDrive не ответил на %1 за %2 с.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2503"/>
        <source>Other Cyphal nodes on the bus: %1.</source>
        <translation>Другие узлы Cyphal на шине: %1.</translation>
    </message>
    <message numerus="yes">
        <location filename="../mainwindow.cpp" line="2531"/>
        <source>Connected to %1: %n actuator(s) found.</source>
        <translation>
            <numerusform>Подключено к %1: найден %n привод.</numerusform>
            <numerusform>Подключено к %1: найдено %n привода.</numerusform>
            <numerusform>Подключено к %1: найдено %n приводов.</numerusform>
        </translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2539"/>
        <source>node %1 (%2)</source>
        <translation>узел %1 (%2)</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2542"/>
        <source>Actuator fault</source>
        <translation>Авария привода</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2543"/>
        <source>These actuators report a fault (is_fault = 1): %1.

Tests cannot be run on them until the fault is cleared.</source>
        <translation>Эти приводы сообщают об аварии (is_fault = 1): %1.

Проверки на них нельзя запускать, пока авария не устранена.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2555"/>
        <source>Actuator %1 (node %2) appeared on the bus and reports a fault.</source>
        <translation>Привод %1 (узел %2) появился на шине и сообщает об аварии.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2558"/>
        <source>Actuator %1 (node %2) appeared on the bus.</source>
        <translation>Привод %1 (узел %2) появился на шине.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2633"/>
        <source>Could not read &apos;%1&apos;: %2</source>
        <translation>Не удалось прочитать «%1»: %2</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2684"/>
        <source>Actuator node %1 stopped sending heartbeats.</source>
        <translation>Привод (узел %1) перестал отправлять heartbeat.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2700"/>
        <source>Actuator %1 (node %2) went quiet after the register write; waiting for it to restart...</source>
        <translation>Привод %1 (узел %2) перестал отвечать после записи регистров; ожидание его перезапуска...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2721"/>
        <source>Actuator %1 (node %2) stopped sending heartbeats. The connection has been closed.</source>
        <translation>Привод %1 (узел %2) перестал отправлять heartbeat. Соединение закрыто.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2730"/>
        <source>Connection lost</source>
        <translation>Связь потеряна</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2745"/>
        <source>Actuator node %1 is back.</source>
        <translation>Привод (узел %1) снова на связи.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2870"/>
        <source>V</source>
        <translation>В</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2905"/>
        <source>actuator</source>
        <translation>привод</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2907"/>
        <source>torque sensor</source>
        <translation>датчик момента</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2909"/>
        <source>brake</source>
        <translation>тормоз</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2913"/>
        <source>Actuator and all the testbench devices are connected</source>
        <translation>Привод и все устройства стенда подключены</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2914"/>
        <source>You can start any test you want</source>
        <translation>Можно запускать любую проверку</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2915"/>
        <source>You also can view previous results</source>
        <translation>Также можно просмотреть предыдущие результаты</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2918"/>
        <source>Testbench is not fully ready</source>
        <translation>Стенд готов не полностью</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2920"/>
        <source>These devices are not connected: %1</source>
        <translation>Не подключены устройства: %1</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2922"/>
        <source>Check physical connection or configure devices in Preferences dialog</source>
        <translation>Проверьте физическое подключение или настройте устройства в окне «Параметры»</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2989"/>
        <source>Connect to the actuator to run the test again.</source>
        <translation>Подключитесь к приводу, чтобы повторить проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="2997"/>
        <source>Viewing results of this test type is not available yet.</source>
        <translation>Просмотр результатов проверок этого типа пока недоступен.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3003"/>
        <source>Connect to the actuator to start a new test.</source>
        <translation>Подключитесь к приводу, чтобы начать новую проверку.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3029"/>
        <source>A Trajectory Response test is running. Stop it and close the program? The data collected so far will be discarded.</source>
        <translation>Идёт проверка «Отработка траектории». Остановить её и закрыть программу? Собранные данные не будут сохранены.</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3039"/>
        <source>Stopping the test before closing...</source>
        <translation>Остановка проверки перед закрытием...</translation>
    </message>
    <message>
        <location filename="../mainwindow.cpp" line="3040"/>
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
        <location filename="../ui/result_plot_controller.cpp" line="259"/>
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
        <location filename="../ui/result_plot_controller.cpp" line="275"/>
        <source>There is nothing to save.</source>
        <translation>Сохранять нечего.</translation>
    </message>
    <message>
        <location filename="../ui/result_plot_controller.cpp" line="282"/>
        <location filename="../ui/result_plot_controller.cpp" line="329"/>
        <source>Could not write %1: %2</source>
        <translation>Не удалось записать %1: %2</translation>
    </message>
</context>
<context>
    <name>ResultsCardController</name>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="180"/>
        <source>%1 was written in a format this version of the program does not know (schema_version %2, expected %3). The values that could be read are shown; some may be missing.</source>
        <translation>Файл %1 записан в формате, неизвестном этой версии программы (schema_version %2, ожидается %3). Показаны значения, которые удалось прочитать; часть из них может отсутствовать.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="186"/>
        <source>missing</source>
        <translation>отсутствует</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="205"/>
        <source>This test has no %1.</source>
        <translation>В этой проверке нет файла %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="209"/>
        <source>%1 could not be read.</source>
        <translation>Не удалось прочитать %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="258"/>
        <source>Trajectory Response</source>
        <translation>Отработка траектории</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="260"/>
        <source>(interrupted)</source>
        <translation>(прервана)</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="380"/>
        <source>Transient Response</source>
        <translation>Переходный процесс</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="398"/>
        <location filename="../ui/results_card_controller.cpp" line="457"/>
        <source>Position</source>
        <translation>Положение</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="400"/>
        <location filename="../ui/results_card_controller.cpp" line="466"/>
        <source>Velocity</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="402"/>
        <location filename="../ui/results_card_controller.cpp" line="476"/>
        <source>Torque</source>
        <translation>Момент</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="404"/>
        <source>Temperature</source>
        <translation>Температура</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="406"/>
        <source>Bus Voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="430"/>
        <source>Loading...</source>
        <translation>Загрузка...</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="459"/>
        <source>Position, %1</source>
        <translation>Положение, %1</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="468"/>
        <source>Velocity, %1</source>
        <translation>Скорость, %1</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="478"/>
        <source>Torque, N%1m</source>
        <translation>Момент, Н%1м</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="482"/>
        <source>Motor temperature</source>
        <translation>Температура двигателя</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="484"/>
        <source>Temperature, %1C</source>
        <translation>Температура, %1C</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="488"/>
        <source>Bus voltage</source>
        <translation>Напряжение шины</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="490"/>
        <source>Bus voltage, V</source>
        <translation>Напряжение шины, В</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="495"/>
        <source>t, s</source>
        <translation>t, с</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="521"/>
        <source>Reference</source>
        <translation>Задание</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="532"/>
        <source>Torque (DYN-200)</source>
        <translation>Момент (DYN-200)</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="543"/>
        <source>This test has no %1 data.</source>
        <translation>В этой проверке нет данных: %1.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="621"/>
        <source>The recording of this test is not loaded.</source>
        <translation>Запись этой проверки не загружена.</translation>
    </message>
    <message>
        <location filename="../ui/results_card_controller.cpp" line="648"/>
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
        <location filename="../storage/test_index.cpp" line="170"/>
        <location filename="../storage/test_params.cpp" line="90"/>
        <source>Could not read %1: %2</source>
        <translation>Не удалось прочитать %1: %2</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="147"/>
        <source>&quot;%1&quot; cannot be used as a test name.</source>
        <translation>«%1» нельзя использовать как имя проверки.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="162"/>
        <source>A test folder named %1 already exists.</source>
        <translation>Папка проверки %1 уже существует.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="178"/>
        <source>Could not rename the folder %1.</source>
        <translation>Не удалось переименовать папку %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="197"/>
        <source>Could not update test_name in %1.</source>
        <translation>Не удалось обновить test_name в %1.</translation>
    </message>
    <message>
        <location filename="../storage/test_index.cpp" line="215"/>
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
</TS>
