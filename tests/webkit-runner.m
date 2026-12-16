/* Offscreen HTML + JS QA using installed macOS WebKit. No external URL needed.
   Usage: runner html width height png [javascript-file] [base-URL] */
#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
static void tick(double n){[[NSRunLoop currentRunLoop]runUntilDate:[NSDate dateWithTimeIntervalSinceNow:n]];}
int main(int argc,char**argv){ @autoreleasepool {
if(argc<5)return 2;[NSApplication sharedApplication];int w=atoi(argv[2]),h=atoi(argv[3]);NSRect f=NSMakeRect(0,0,w,h);
WebView *view=[[WebView alloc]initWithFrame:f frameName:nil groupName:@"Elsewhere-QA-Isolated"];[view setShouldUpdateWhileOffscreen:YES];
NSString *html=[NSString stringWithContentsOfFile:@(argv[1]) encoding:NSUTF8StringEncoding error:nil];
NSURL *base=argc>6?[NSURL URLWithString:@(argv[6])]:[NSURL fileURLWithPath:@(argv[1])];
[[view mainFrame]loadHTMLString:html baseURL:base];for(int i=0;i<60;i++){tick(.05);if([[view stringByEvaluatingJavaScriptFromString:@"String(!!document.querySelector('.hero'))"] isEqual:@"true"])break;}
if(argc>5&&strlen(argv[5])){NSString *js=[NSString stringWithContentsOfFile:@(argv[5]) encoding:NSUTF8StringEncoding error:nil];[view stringByEvaluatingJavaScriptFromString:js];NSString *result=nil;
for(int i=0;i<1000;i++){tick(.05);result=[view stringByEvaluatingJavaScriptFromString:@"window.__qa||''"];if(result.length)break;}printf("%s\n",result.UTF8String);if(![result hasPrefix:@"PASS"])return 3;}
[view stringByEvaluatingJavaScriptFromString:@"document.activeElement?.blur();document.querySelector('#toast')?.classList.remove('on');document.querySelector('#toast').textContent='';window.scrollTo(0,0)"];tick(.15);NSBitmapImageRep *im=[view bitmapImageRepForCachingDisplayInRect:f];[view cacheDisplayInRect:f toBitmapImageRep:im];
[[im representationUsingType:NSBitmapImageFileTypePNG properties:@{}]writeToFile:@(argv[4]) atomically:YES];return 0;}}
