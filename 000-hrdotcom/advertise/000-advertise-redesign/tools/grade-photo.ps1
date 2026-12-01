param([string]$src, [string]$dst, [double]$fx, [int]$W = 760, [int]$H = 570, [int]$maxY = 0, [double[]]$lift = @(0.035, 0.02, 0.065), [double]$sat = 0.78, [double]$k = 0.93, [int]$maxKB = 80, [double]$fy = 0.5)
Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Image]::FromFile($src); $ih = if ($maxY -gt 0) { $maxY } else { $img.Height }
$ar = $W / $H
if ($img.Width / $ih -gt $ar) { $ch = $ih; $cw = [int]($ch * $ar) } else { $cw = $img.Width; $ch = [int]($cw / $ar) }
$cx = [int]([Math]::Min([Math]::Max($img.Width * $fx - $cw / 2, 0), $img.Width - $cw))
$cy = [int]([Math]::Min([Math]::Max($ih * $fy - $ch / 2, 0), $ih - $ch))
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
# Grade: 22 percent desaturation, slightly softer contrast, a color lift in the shadows (violet by default, -lift r,g,b to change)
$s = $sat; $lr = 0.2126; $lg = 0.7152; $lb = 0.0722
$m = New-Object System.Drawing.Imaging.ColorMatrix
$m.Matrix00 = $k*(($lr*(1-$s))+$s); $m.Matrix01 = $k*($lr*(1-$s)); $m.Matrix02 = $k*($lr*(1-$s))
$m.Matrix10 = $k*($lg*(1-$s)); $m.Matrix11 = $k*(($lg*(1-$s))+$s); $m.Matrix12 = $k*($lg*(1-$s))
$m.Matrix20 = $k*($lb*(1-$s)); $m.Matrix21 = $k*($lb*(1-$s)); $m.Matrix22 = $k*(($lb*(1-$s))+$s)
$m.Matrix33 = 1; $m.Matrix44 = 1
$m.Matrix40 = $lift[0]; $m.Matrix41 = $lift[1]; $m.Matrix42 = $lift[2]
$ia = New-Object System.Drawing.Imaging.ImageAttributes
$ia.SetColorMatrix($m)
$g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $W, $H), $cx, $cy, $cw, $ch, [System.Drawing.GraphicsUnit]::Pixel, $ia)
$g.Dispose(); $img.Dispose()
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
foreach ($q in 82, 76, 70, 64, 58) {
  $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter -ArgumentList @([System.Drawing.Imaging.Encoder]::Quality, [long]$q)
  $bmp.Save($dst, $codec, $ep)
  if ((Get-Item $dst).Length -lt ($maxKB * 1KB)) { break }
}
$bmp.Dispose()
"{0} q{1} {2} KB" -f (Split-Path $dst -Leaf), $q, [int]((Get-Item $dst).Length / 1KB)
