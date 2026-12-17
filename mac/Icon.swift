// Original vector artwork for Codex Prism on macOS · GPL-3.0-only
import AppKit
func color(_ hex: Int) -> NSColor {
    NSColor(srgbRed: CGFloat(hex >> 16) / 255, green: CGFloat((hex >> 8) & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: 1)
}
for n in [16,32,128,256,512] {
    for scale in [1,2] {
        let size = n * scale
        let bitmap = NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:size,pixelsHigh:size,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep:bitmap)!
        NSGraphicsContext.current!.cgContext.scaleBy(x:CGFloat(size)/1024,y:CGFloat(size)/1024)
        let box = NSBezierPath(roundedRect:NSRect(x:90,y:90,width:844,height:844),xRadius:192,yRadius:192)
        NSGradient(colors:[0x101122,0x1a193a,0x363568].map(color))!.draw(in:box,angle:70)
        color(0x514f76).setStroke(); box.lineWidth=5; box.stroke()
        func facet(_ coords:[CGFloat], _ colors:[Int], _ angle:CGFloat) {
            let p=NSBezierPath()
            p.move(to:NSPoint(x:coords[0],y:coords[1]))
            for k in stride(from:2,to:coords.count,by:2) {p.line(to:NSPoint(x:coords[k],y:coords[k+1]))}
            p.close()
            NSGradient(colors:colors.map(color))!.draw(in:p,angle:angle)
        }
        facet([202,337,504,817,504,646,337,379],[0x438bff,0x64f8ff,0xf1fffe],60)
        facet([504,817,825,337,673,379,504,646],[0xff836a,0xffbc87,0xfff7ed],117)
        facet([202,337,504,228,825,337,673,379,337,379],[0x337fff,0x9b80ff,0xff68bd,0xffad66],0)
        facet([337,379,504,646,673,379],[0x343992,0x9c96ff],105)
        facet([337,379,504,646,504,461],[0x2ebeff,0xa9f2ff],70)
        facet([504,461,504,646,673,379],[0xf16bba,0xffd6bf],110)
        facet([337,379,504,461,673,379],[0x6678ff,0xf0ceff],5)
        facet([504,817,504,646,337,379],[0x2680f2,0x9eeafa],68)
        facet([504,817,673,379,504,646],[0xef6391,0xffe5c7],120)
        facet([202,337,337,379,673,379,825,337,504,351],[0x9cffff,0xfaf6ff,0xffcdb2],0)
        let url=URL(fileURLWithPath:"Prism.iconset/icon_\(n)x\(n)\(scale == 2 ? "@2x" : "").png")
        try bitmap.representation(using:.png,properties:[:])!.write(to:url)
    }
}
