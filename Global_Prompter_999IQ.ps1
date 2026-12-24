Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$ollama = "http://localhost" + ":11434/api/chat"

Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;
public class WinApi79 {
    [DllImport("user32.dll")] public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);
    [DllImport("user32.dll")] public static extern bool UnregisterHotKey(IntPtr hWnd, int id);
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
}
public class HotKeyForm79 : Form {
    public Action OnTrigger;
    protected override void WndProc(ref Message m) {
        if (m.Msg == 0x0312 && OnTrigger != null) OnTrigger();
        base.WndProc(ref m);
    }
}
"@

$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Icon = [System.Drawing.SystemIcons]::Shield
$notify.Text = "HUD Суфлёр 999 IQ (Ctrl+Shift+Space)"
$notify.Visible = $true

$menu = New-Object System.Windows.Forms.ContextMenuStrip
$exitItem = $menu.Items.Add("Выход из HUD Суфлёра")
$exitItem.Add_Click({ $notify.Visible = $false; [WinApi79]::UnregisterHotKey($mf.Handle, 1); $mf.Close() })
$notify.ContextMenuStrip = $menu

function Show-HudOverlay($srcText, $targetHwnd) {
    $hud = New-Object System.Windows.Forms.Form
    $hud.FormBorderStyle = 'None'
    $hud.StartPosition = 'Manual'
    $hud.TopMost = $true
    $hud.BackColor = [System.Drawing.Color]::FromArgb(12, 13, 20)
    $hud.Size = New-Object System.Drawing.Size(440, 275)

    $pos = [System.Windows.Forms.Cursor]::Position
    $scr = [System.Windows.Forms.Screen]::FromPoint($pos).WorkingArea
    $x = [Math]::Min($scr.Right - 450, [Math]::Max($scr.Left + 10, $pos.X - 20))
    $y = [Math]::Min($scr.Bottom - 285, [Math]::Max($scr.Top + 10, $pos.Y + 15))
    $hud.Location = New-Object System.Drawing.Point($x, $y)
    $hud.KeyPreview = $true

    $title = New-Object System.Windows.Forms.Label
    $title.Text = "⚡ СУФЛЁР 999 IQ (Нажми 1, 2, 3 или кликни | Esc — закрыть)"
    $title.ForeColor = [System.Drawing.Color]::FromArgb(129, 140, 248)
    $title.Font = New-Object System.Drawing.Font("Segoe UI", 9, [System.Drawing.FontStyle]::Bold)
    $title.Location = New-Object System.Drawing.Point(12, 10)
    $title.Size = New-Object System.Drawing.Size(416, 20)
    $hud.Controls.Add($title)

    $btns = @()
    $labels = @("⏳ 1) Мягкий сдвиг рамки...", "⏳ 2) Жёсткие границы...", "⏳ 3) Ход 999 IQ...")
    for ($i = 0; $i -lt 3; $i++) {
        $b = New-Object System.Windows.Forms.Button
        $b.FlatStyle = 'Flat'
        $b.FlatAppearance.BorderColor = [System.Drawing.Color]::FromArgb(79, 70, 229)
        $b.BackColor = [System.Drawing.Color]::FromArgb(22, 24, 38)
        $b.ForeColor = [System.Drawing.Color]::White
        $b.Font = New-Object System.Drawing.Font("Segoe UI", 9.5)
        $b.TextAlign = 'MiddleLeft'
        $b.Location = New-Object System.Drawing.Point(12, (38 + $i * 74))
        $b.Size = New-Object System.Drawing.Size(416, 66)
        $b.Text = $labels[$i]
        $b.Tag = ""
        $b.Add_Click({
            param($s, $e)
            if ($s.Tag -ne "") {
                [System.Windows.Forms.Clipboard]::SetText($s.Tag)
                $hud.Close()
                Start-Sleep -Milliseconds 120
                [WinApi79]::SetForegroundWindow($targetHwnd) | Out-Null
                Start-Sleep -Milliseconds 80
                [System.Windows.Forms.SendKeys]::SendWait("^v")
            }
        })
        $hud.Controls.Add($b)
        $btns += $b
    }

    $hud.Add_KeyDown({
        param($s, $e)
        if ($e.KeyCode -eq 'Escape') { $hud.Close() }
        elseif ($e.KeyCode -eq 'D1' -and $btns[0].Tag -ne "") { $btns[0].PerformClick() }
        elseif ($e.KeyCode -eq 'D2' -and $btns[1].Tag -ne "") { $btns[1].PerformClick() }
        elseif ($e.KeyCode -eq 'D3' -and $btns[2].Tag -ne "") { $btns[2].PerformClick() }
    })

    $hud.Add_Shown({
        [System.Windows.Forms.Application]::DoEvents()
        $payload = @{
            model = "qwen2.5:3b"; stream = $false; keep_alive = "60m"; format = "json"
            options = @{ num_predict = 160; num_ctx = 512; temperature = 0.7 }
            messages = @(
                @{ role = "system"; content = "Ты мастер переговоров 999 IQ. Напиши 3 коротких, сильных варианта ответа на сообщение собеседника (без оправданий и воды). Верни строго JSON: {`"v1`":`"лёгкий сдвиг рамки`",`"v2`":`"жёсткие границы`",`"v3`":`"ход гроссмейстера 999 IQ`"}" },
                @{ role = "user"; content = $srcText }
            )
        } | ConvertTo-Json -Depth 5 -Compress

        try {
            $res = Invoke-RestMethod -Uri $ollama -Method Post -Body ([System.Text.Encoding]::UTF8.GetBytes($payload)) -ContentType "application/json; charset=utf-8" -TimeoutSec 12
            $obj = $res.message.content | ConvertFrom-Json
            $vals = @($obj.v1, $obj.v2, $obj.v3)
            for ($k = 0; $k -lt 3; $k++) {
                if ($vals[$k]) {
                    $btns[$k].Tag = $vals[$k]
                    $btns[$k].Text = "$($k+1)) $($vals[$k])"
                }
            }
        } catch {
            $btns[0].Text = "⚠ Ollama не запущена. Открой ярлык игры для старта нейросети."
        }
    })

    $hud.ShowDialog() | Out-Null
}

$mf = New-Object HotKeyForm79
$mf.ShowInTaskbar = $false
$mf.WindowState = 'Minimized'
$mf.FormBorderStyle = 'None'

$mf.OnTrigger = {
    $fg = [WinApi79]::GetForegroundWindow()
    Start-Sleep -Milliseconds 150
    [System.Windows.Forms.SendKeys]::SendWait("^c")
    Start-Sleep -Milliseconds 150
    $clip = [System.Windows.Forms.Clipboard]::GetText()
    if ($clip -and $clip.Trim().Length -gt 1) {
        Show-HudOverlay $clip.Trim() $fg
    }
}

$mf.Add_Load({ [WinApi79]::RegisterHotKey($mf.Handle, 1, 0x0006, 0x20) | Out-Null })
[System.Windows.Forms.Application]::Run($mf)
