import sys, os, math, random
from PySide6.QtCore import Qt, QTimer, QUrl, QPointF
from PySide6.QtGui import QPainter, QColor, QPen, QBrush, QFont, QLinearGradient, QRadialGradient
from PySide6.QtWidgets import QApplication, QMainWindow, QWidget, QVBoxLayout, QHBoxLayout, QPushButton
from PySide6.QtWebEngineWidgets import QWebEngineView
from PySide6.QtWebEngineCore import QWebEngineSettings

class Obsidian3DTesseractHUD(QWidget):
    """3D-проектор 11-го измерения в стиле Обсидиан + Янтарь + Кровавый неон (без фиолетового)"""
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setMinimumHeight(148)
        self.setMaximumHeight(165)
        self.setMouseTracking(True)
        self.angle = 0.0
        self.mouse_x = 500
        self.mouse_y = 75
        self.madness = False
        self.whispers = [
            "«Пауза в три удара сердца сломает его игру...»",
            "«Биполяр меняет маску — следи за дыханием»",
            "«Тот, кто задаёт вопросы, держит нити»",
            "«Проверь цифры в уме... зазеркалье лжёт»",
            "«Сломай шаблон — и стена рухнет сама»"
        ]
        self.active_whisper = self.whispers[0]
        self.whisper_alpha = 0
        self.whisper_tick = 0

        self.particles = [
            [random.uniform(0, 1800), random.uniform(0, 160), random.uniform(-1.1, 1.1), random.uniform(-0.7, 0.7), random.uniform(1.6, 3.6)]
            for _ in range(65)
        ]
        self.timer = QTimer(self)
        self.timer.timeout.connect(self.tick)
        self.timer.start(20)

    def mouseMoveEvent(self, event):
        self.mouse_x = event.position().x()
        self.mouse_y = event.position().y()

    def toggle_madness(self):
        self.madness = not self.madness
        self.active_whisper = random.choice(self.whispers)
        self.whisper_tick = 0

    def tick(self):
        self.angle += 0.068 if self.madness else 0.022
        w, h = max(1, self.width()), max(1, self.height())
        for p in self.particles:
            p[0] += p[2] * (2.4 if self.madness else 1.0)
            p[1] += p[3] * (2.4 if self.madness else 1.0)
            if p[0] < 0 or p[0] > w: p[2] *= -1
            if p[1] < 0 or p[1] > h: p[3] *= -1

        self.whisper_tick += 1
        if self.whisper_tick > 180:
            self.whisper_tick = 0
            self.active_whisper = random.choice(self.whispers)
        self.whisper_alpha = int(210 * math.sin((self.whisper_tick / 180.0) * math.pi))
        self.update()

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.setRenderHint(QPainter.Antialiasing)
        w, h = self.width(), self.height()

        # Глубокий обсидиановый фон с алым или янтарным центром
        grad = QLinearGradient(0, 0, w, h)
        if self.madness:
            grad.setColorAt(0.0, QColor(14, 4, 6))
            grad.setColorAt(0.5, QColor(34, 8, 12))
            grad.setColorAt(1.0, QColor(10, 4, 6))
        else:
            grad.setColorAt(0.0, QColor(7, 7, 10))
            grad.setColorAt(0.5, QColor(20, 16, 12))
            grad.setColorAt(1.0, QColor(7, 7, 10))
        painter.fillRect(0, 0, w, h, grad)

        # Золотая/алая нижняя рамка проектора
        border_c = QColor(239, 68, 68, 180) if self.madness else QColor(217, 119, 6, 150)
        painter.setPen(QPen(border_c, 1.5))
        painter.drawLine(0, h - 1, w, h - 1)

        # Созвездие янтарных и алых частиц, тянущихся к курсору мыши
        for i, p in enumerate(self.particles):
            dm = math.hypot(self.mouse_x - p[0], self.mouse_y - p[1])
            if dm < 200:
                alpha = int(210 * (1 - dm / 200))
                lc = QColor(239, 68, 68, alpha) if self.madness else QColor(245, 158, 11, alpha)
                painter.setPen(QPen(lc, 1.4))
                painter.drawLine(QPointF(p[0], p[1]), QPointF(self.mouse_x, self.mouse_y))

            dc = QColor(239, 68, 68, 220) if self.madness else QColor(245, 158, 11, 200)
            painter.setPen(Qt.NoPen)
            painter.setBrush(QBrush(dc))
            painter.drawEllipse(QPointF(p[0], p[1]), p[4], p[4])

        # 3D-ТЕССЕРАКТ В ЦЕНТРЕ + ДВА ОРБИТАЛЬНЫХ ЯДРА БИПОЛЯРА
        cx, cy = w / 2.0, h / 2.0
        tilt_x = (self.mouse_y - cy) * 0.005
        tilt_y = (self.mouse_x - cx) * 0.005

        verts_4d = [
            (-1 if i & 1 else 1, -1 if i & 2 else 1, -1 if i & 4 else 1, -1 if i & 8 else 1)
            for i in range(16)
        ]
        proj = []
        a = self.angle + tilt_y
        b = self.angle * 0.72 + tilt_x
        for x, y, z, w4 in verts_4d:
            xw = x * math.cos(a) - w4 * math.sin(a)
            ww = x * math.sin(a) + w4 * math.cos(a)
            yz = y * math.cos(b) - z * math.sin(b)
            sc = 52.0 / (3.0 - ww * 0.65)
            proj.append((cx + xw * sc, cy + yz * sc))

        edge_col = QColor(248, 113, 113, 230) if self.madness else QColor(251, 191, 36, 220)
        painter.setPen(QPen(edge_col, 1.8))
        for i in range(16):
            for j in range(i + 1, 16):
                if (i ^ j) in (1, 2, 4, 8):
                    painter.drawLine(QPointF(*proj[i]), QPointF(*proj[j]))

        # Левое ядро (Ледяная бирюза) и Правое ядро (Кровавый неон)
        y1 = cy + math.sin(self.angle * 2.4) * 20
        y2 = cy - math.sin(self.angle * 2.4) * 20

        g1 = QRadialGradient(cx - 155, y1, 26)
        g1.setColorAt(0, QColor(56, 189, 248, 250))
        g1.setColorAt(1, QColor(56, 189, 248, 0))
        painter.setBrush(QBrush(g1))
        painter.setPen(Qt.NoPen)
        painter.drawEllipse(QPointF(cx - 155, y1), 26, 26)

        g2 = QRadialGradient(cx + 155, y2, 26)
        g2.setColorAt(0, QColor(239, 68, 68, 250))
        g2.setColorAt(1, QColor(239, 68, 68, 0))
        painter.setBrush(QBrush(g2))
        painter.drawEllipse(QPointF(cx + 155, y2), 26, 26)

        # Рукописные чернильные мысли по бокам 3D-проектора
        painter.setPen(QColor(254, 202, 202, max(40, self.whisper_alpha)) if self.madness else QColor(253, 230, 138, 195))
        painter.setFont(QFont("Segoe Print", 11, QFont.Bold))
        painter.drawText(22, 32, "11-Е ИЗМЕРЕНИЕ • ОБСИДИАН 999 IQ")
        if self.madness:
            painter.drawText(22, h - 18, self.active_whisper)


class Psycho3DMainWindow(QMainWindow):
    def __init__(self, html_path):
        super().__init__()
        self.setWindowTitle("ИНТЕЛЛЕКТ-ПРОФАЙЛЕР 3D // ОБСИДИАНОВАЯ ОБОЛОЧКА БЕЗУМИЯ")
        self.setStyleSheet("""
            QMainWindow { background-color: #060608; }
            QPushButton {
                background-color: #141418;
                color: #f4f4f5;
                border: 1px solid #3f3f46;
                border-bottom: 3px solid #09090b;
                padding: 7px 15px;
                font-weight: bold;
                font-size: 12px;
                border-radius: 6px;
            }
            QPushButton:hover {
                border-color: #f59e0b;
                background-color: #1c1917;
                color: #fef3c7;
            }
            QPushButton:pressed {
                border-bottom: 1px solid #09090b;
                padding-top: 9px;
            }
        """)

        central = QWidget()
        self.setCentralWidget(central)
        layout = QVBoxLayout(central)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)

        self.core_3d = Obsidian3DTesseractHUD()
        layout.addWidget(self.core_3d)

        ctrl_bar = QHBoxLayout()
        ctrl_bar.setContentsMargins(14, 6, 14, 6)
        ctrl_bar.setSpacing(10)

        btn_mad = QPushButton("👁️ РЕЖИМ БЕЗУМИЯ 3D-ЯДРА")
        btn_mad.setStyleSheet("background:#7f1d1d; color:#fff; border:1px solid #ef4444; border-bottom:3px solid #450a0a;")
        btn_mad.clicked.connect(self.on_toggle_madness)

        btn_note = QPushButton("📓 ПОТЁРТАЯ ЗАПИСНАЯ КНИЖКА")
        btn_note.setStyleSheet("background:#291a0e; color:#fde68a; border:1px solid #d97706; border-bottom:3px solid #170c07;")
        btn_note.clicked.connect(lambda: self.web.page().runJavaScript("if(typeof openVintageNotebook==='function') openVintageNotebook();"))

        btn_11d = QPushButton("🌌 11-Е ИЗМЕРЕНИЕ (СИНТЕЗ)")
        btn_11d.setStyleSheet("background:#0c1926; color:#38bdf8; border:1px solid #0284c7; border-bottom:3px solid #08121c;")
        btn_11d.clicked.connect(lambda: self.web.page().runJavaScript("if(typeof launch11thDimensionSynthesis==='function') launch11thDimensionSynthesis();"))

        btn_hide_3d = QPushButton("⬍ СВЕРНУТЬ / РАЗВЕРНУТЬ 3D-ЯДРО")
        btn_hide_3d.clicked.connect(lambda: self.core_3d.setVisible(not self.core_3d.isVisible()))

        ctrl_bar.addWidget(btn_mad)
        ctrl_bar.addWidget(btn_note)
        ctrl_bar.addWidget(btn_11d)
        ctrl_bar.addStretch()
        ctrl_bar.addWidget(btn_hide_3d)
        layout.addLayout(ctrl_bar)

        self.web = QWebEngineView()
        settings = self.web.settings()
        settings.setAttribute(QWebEngineSettings.LocalContentCanAccessFileUrls, True)
        settings.setAttribute(QWebEngineSettings.LocalContentCanAccessRemoteUrls, True)
        self.web.load(QUrl.fromLocalFile(html_path))
        layout.addWidget(self.web, 1)

    def on_toggle_madness(self):
        self.core_3d.toggle_madness()
        self.web.page().runJavaScript("if(typeof togglePsychoMadnessUI==='function') togglePsychoMadnessUI();")

if __name__ == "__main__":
    app = QApplication(sys.argv)
    html_file = os.path.abspath(os.path.join(os.path.dirname(__file__), "index.html"))
    win = Psycho3DMainWindow(html_file)
    win.showMaximized()
    sys.exit(app.exec())
