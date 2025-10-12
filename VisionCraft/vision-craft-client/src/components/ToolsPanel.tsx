import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Ruler,
  MessageSquare,
  Scissors,
  Layers,
  Sun,
  Palette,
  ChevronRight,
  Plus,
  Trash2
} from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';

const TOOLS = [
  { id: 'measure', name: 'Measure', icon: Ruler },
  { id: 'annotate', name: 'Annotate', icon: MessageSquare },
  { id: 'slice', name: 'Slice', icon: Scissors },
  { id: 'layers', name: 'Layers', icon: Layers },
  { id: 'lighting', name: 'Lighting', icon: Sun },
  { id: 'materials', name: 'Materials', icon: Palette }
];

export function ToolsPanel() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTool, setActiveTool] = useState('measure');

  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? 48 : 320 }}
      className="border-l border-border bg-card/50 backdrop-blur-sm flex flex-col relative"
    >
      {/* Collapse Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-4 top-4 z-10 rounded-full bg-card border border-border shadow-md"
      >
        <motion.div
          animate={{ rotate: isCollapsed ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight className="w-4 h-4" />
        </motion.div>
      </Button>

      <AnimatePresence mode="wait">
        {isCollapsed ? (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-2 p-2"
          >
            {TOOLS.map((tool) => (
              <Button
                key={tool.id}
                variant={activeTool === tool.id ? 'default' : 'ghost'}
                size="icon"
                onClick={() => {
                  setActiveTool(tool.id);
                  setIsCollapsed(false);
                }}
                title={tool.name}
              >
                <tool.icon className="w-5 h-5" />
              </Button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-1 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-border">
              <h3>Tools</h3>
            </div>

            {/* Tool Tabs */}
            <Tabs value={activeTool} onValueChange={setActiveTool} className="flex-1 flex flex-col">
              <TabsList className="grid grid-cols-3 mx-4 mt-4">
                {TOOLS.slice(0, 3).map((tool) => (
                  <TabsTrigger key={tool.id} value={tool.id} className="gap-2">
                    <tool.icon className="w-4 h-4" />
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsList className="grid grid-cols-3 mx-4 mt-2">
                {TOOLS.slice(3).map((tool) => (
                  <TabsTrigger key={tool.id} value={tool.id} className="gap-2">
                    <tool.icon className="w-4 h-4" />
                  </TabsTrigger>
                ))}
              </TabsList>

              <ScrollArea className="flex-1 mt-4">
                {/* Measure Tool */}
                <TabsContent value="measure" className="px-4 pb-4 space-y-4">
                  <div>
                    <Label>Measurement Type</Label>
                    <Select defaultValue="distance">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="distance">Point to Point</SelectItem>
                        <SelectItem value="angle">Angle</SelectItem>
                        <SelectItem value="area">Area</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Units</Label>
                    <Select defaultValue="meters">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="meters">Meters (m)</SelectItem>
                        <SelectItem value="feet">Feet (ft)</SelectItem>
                        <SelectItem value="inches">Inches (in)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>Measurements (0)</Label>
                      <Button size="sm" variant="ghost" className="gap-1">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="text-sm text-muted-foreground text-center py-8">
                      Click on the model to add measurements
                    </div>
                  </div>
                </TabsContent>

                {/* Annotate Tool */}
                <TabsContent value="annotate" className="px-4 pb-4 space-y-4">
                  <div>
                    <Label>Annotation Type</Label>
                    <Select defaultValue="text">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text Label</SelectItem>
                        <SelectItem value="image">Image Pin</SelectItem>
                        <SelectItem value="comment">Comment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full gap-2">
                    <Plus className="w-4 h-4" />
                    Add Annotation
                  </Button>

                  <Separator />

                  <div>
                    <Label className="mb-2">Active Annotations (0)</Label>
                    <div className="text-sm text-muted-foreground text-center py-8">
                      No annotations yet
                    </div>
                  </div>
                </TabsContent>

                {/* Slice Tool */}
                <TabsContent value="slice" className="px-4 pb-4 space-y-4">
                  <div>
                    <Label>Slice Axis</Label>
                    <Select defaultValue="y">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="x">X Axis</SelectItem>
                        <SelectItem value="y">Y Axis</SelectItem>
                        <SelectItem value="z">Z Axis</SelectItem>
                        <SelectItem value="custom">Custom Plane</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Position</Label>
                    <Slider defaultValue={[50]} max={100} step={1} />
                  </div>

                  <div className="space-y-2">
                    <Label>Thickness</Label>
                    <Slider defaultValue={[10]} max={100} step={1} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="ghost-mode">Ghost Mode</Label>
                    <Switch id="ghost-mode" />
                  </div>
                </TabsContent>

                {/* Layers Tool */}
                <TabsContent value="layers" className="px-4 pb-4 space-y-3">
                  <div className="space-y-3">
                    {['Mesh', 'Point Cloud', 'Wireframe', 'Texture'].map((layer) => (
                      <div key={layer} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{layer}</span>
                        </div>
                        <Switch defaultChecked={layer === 'Mesh' || layer === 'Texture'} />
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Opacity</Label>
                    <Slider defaultValue={[100]} max={100} step={1} />
                  </div>
                </TabsContent>

                {/* Lighting Tool */}
                <TabsContent value="lighting" className="px-4 pb-4 space-y-4">
                  <div>
                    <Label>Environment</Label>
                    <Select defaultValue="city">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="city">City</SelectItem>
                        <SelectItem value="studio">Studio</SelectItem>
                        <SelectItem value="sunset">Sunset</SelectItem>
                        <SelectItem value="night">Night</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Exposure</Label>
                    <Slider defaultValue={[100]} max={200} step={1} />
                  </div>

                  <div className="space-y-2">
                    <Label>Ambient Occlusion</Label>
                    <Slider defaultValue={[50]} max={100} step={1} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="shadows">Shadows</Label>
                    <Switch id="shadows" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="auto-rotate">Auto Rotate</Label>
                    <Switch id="auto-rotate" />
                  </div>
                </TabsContent>

                {/* Materials Tool */}
                <TabsContent value="materials" className="px-4 pb-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Roughness</Label>
                    <Slider defaultValue={[30]} max={100} step={1} />
                  </div>

                  <div className="space-y-2">
                    <Label>Metalness</Label>
                    <Slider defaultValue={[0]} max={100} step={1} />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="wireframe">Wireframe</Label>
                    <Switch id="wireframe" />
                  </div>

                  <Separator />

                  <div>
                    <Label>Shading Mode</Label>
                    <Select defaultValue="smooth">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="smooth">Smooth</SelectItem>
                        <SelectItem value="flat">Flat</SelectItem>
                        <SelectItem value="normals">Normals</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
