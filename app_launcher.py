import webview, os, sys

base = sys._MEIPASS if getattr(sys, 'frozen', False) else os.path.dirname(os.path.abspath(__file__))
html_path = os.path.join(base, 'index.html')

webview.create_window('ИНТЕЛЛЕКТ-ПРОФАЙЛЕР v5.0 // 12 БЛОКОВ • 50 ФУНКЦИЙ', html_path, maximized=True, background_color='#020104')
webview.start()
