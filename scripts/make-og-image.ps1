Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

$canvas = [System.Drawing.Color]::FromArgb(250, 248, 244)
$ink = [System.Drawing.Color]::FromArgb(23, 32, 51)
$soft = [System.Drawing.Color]::FromArgb(69, 81, 106)
$line = [System.Drawing.Color]::FromArgb(231, 225, 215)
$white = [System.Drawing.Color]::White
$inkBrush = New-Object System.Drawing.SolidBrush($ink)
$softBrush = New-Object System.Drawing.SolidBrush($soft)
$whiteBrush = New-Object System.Drawing.SolidBrush($white)

$graphics.Clear($canvas)

# Soft accent wash in the top-right corner.
$washRect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
$wash = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $washRect,
  [System.Drawing.Color]::FromArgb(28, 79, 70, 229),
  [System.Drawing.Color]::FromArgb(0, 217, 70, 239),
  35
)
$graphics.FillRectangle($wash, 0, 0, 520, $height)

# Logo mark.
$mark = New-Object System.Drawing.Rectangle(72, 72, 64, 64)
$markBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $mark,
  [System.Drawing.Color]::FromArgb(79, 70, 229),
  [System.Drawing.Color]::FromArgb(217, 70, 239),
  45
)
$graphics.FillRectangle($markBrush, $mark)

$fontLogo = New-Object System.Drawing.Font('Segoe UI', 34, [System.Drawing.FontStyle]::Bold)
$fontHead = New-Object System.Drawing.Font('Segoe UI', 62, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font('Segoe UI', 28, [System.Drawing.FontStyle]::Regular)
$fontPill = New-Object System.Drawing.Font('Segoe UI', 20, [System.Drawing.FontStyle]::Bold)
$fontMark = New-Object System.Drawing.Font('Segoe UI', 34, [System.Drawing.FontStyle]::Bold)

$graphics.DrawString('T', $fontMark, $whiteBrush, 92, 78)
$graphics.DrawString('Tundalo', $fontLogo, $inkBrush, 152, 82)
$graphics.DrawString('Run your shop with', $fontHead, $inkBrush, 72, 250)
$graphics.DrawString('confidence.', $fontHead, $inkBrush, 72, 330)
$graphics.DrawString('Offline sales & receipts for small businesses in Uganda.', $fontSub, $softBrush, 72, 430)

$pills = @('UGX plans', 'Five themes', 'Signed APK')
$x = 72
foreach ($pill in $pills) {
  $size = $graphics.MeasureString($pill, $fontPill)
  $pillRect = New-Object System.Drawing.Rectangle([int]$x, 510, [int]($size.Width + 44), 50)
  $graphics.FillRectangle([System.Drawing.Brushes]::White, $pillRect)
  $graphics.DrawRectangle((New-Object System.Drawing.Pen($line)), $pillRect)
  $graphics.DrawString($pill, $fontPill, $inkBrush, [int]($x + 22), 520)
  $x += [int]($size.Width + 60)
}

$output = Join-Path $PSScriptRoot '..\public\og-image.png'
$bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)

$graphics.Dispose()
$bitmap.Dispose()
$wash.Dispose()
$markBrush.Dispose()
$fontLogo.Dispose()
$fontHead.Dispose()
$fontSub.Dispose()
$fontPill.Dispose()
$fontMark.Dispose()
$inkBrush.Dispose()
$softBrush.Dispose()
$whiteBrush.Dispose()

Write-Output "Wrote $output"
