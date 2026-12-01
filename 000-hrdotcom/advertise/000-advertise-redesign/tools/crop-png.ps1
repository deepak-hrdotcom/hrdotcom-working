# Crops a tall screenshot: -src in.png -dst out.png -y top -h height (full width kept)
param([string]$src,[string]$dst,[int]$y,[int]$h)
Add-Type -AssemblyName System.Drawing
$i=[System.Drawing.Image]::FromFile($src); $b=New-Object System.Drawing.Bitmap $i.Width,$h; $g=[System.Drawing.Graphics]::FromImage($b)
$g.DrawImage($i,(New-Object System.Drawing.Rectangle 0,0,$i.Width,$h),0,$y,$i.Width,$h,[System.Drawing.GraphicsUnit]::Pixel); $g.Dispose(); $i.Dispose(); $b.Save($dst,[System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
