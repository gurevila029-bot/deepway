import eel, os, sys
base = sys._MEIPASS if getattr(sys, 'frozen', False) else os.path.dirname(os.path.abspath(__file__))
eel.init(base)
eel.start('index.html', mode='chrome', cmdline_args=['--start-maximized'])
