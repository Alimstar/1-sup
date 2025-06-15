
import React, { useState, useCallback } from 'react';
import { Responsive, WidthProvider, Layout } from 'react-grid-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings, Plus, X } from 'lucide-react';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface DashboardWidget {
  id: string;
  title: string;
  component: React.ComponentType<any>;
  defaultSize: { w: number; h: number };
  minSize?: { w: number; h: number };
  maxSize?: { w: number; h: number };
}

interface DashboardGridProps {
  widgets: DashboardWidget[];
  editable?: boolean;
}

const DashboardGrid: React.FC<DashboardGridProps> = ({ widgets, editable = false }) => {
  const [layouts, setLayouts] = useState<{ [key: string]: Layout[] }>({});
  const [activeWidgets, setActiveWidgets] = useState<string[]>(
    widgets.map(w => w.id)
  );
  const [editMode, setEditMode] = useState(false);

  const onLayoutChange = useCallback((layout: Layout[], layouts: { [key: string]: Layout[] }) => {
    setLayouts(layouts);
    // Sauvegarder dans localStorage
    localStorage.setItem('dashboard-layouts', JSON.stringify(layouts));
  }, []);

  const toggleWidget = (widgetId: string) => {
    setActiveWidgets(prev => 
      prev.includes(widgetId) 
        ? prev.filter(id => id !== widgetId)
        : [...prev, widgetId]
    );
  };

  const generateLayout = () => {
    return widgets
      .filter(widget => activeWidgets.includes(widget.id))
      .map((widget, index) => ({
        i: widget.id,
        x: (index % 3) * widget.defaultSize.w,
        y: Math.floor(index / 3) * widget.defaultSize.h,
        w: widget.defaultSize.w,
        h: widget.defaultSize.h,
        minW: widget.minSize?.w || 1,
        minH: widget.minSize?.h || 1,
        maxW: widget.maxSize?.w || 12,
        maxH: widget.maxSize?.h || 12,
      }));
  };

  const currentLayouts = Object.keys(layouts).length > 0 
    ? layouts 
    : { lg: generateLayout(), md: generateLayout(), sm: generateLayout() };

  return (
    <div className="space-y-4">
      {editable && (
        <div className="flex justify-between items-center p-4 bg-card rounded-lg border">
          <h3 className="text-lg font-medium">Configuration du tableau de bord</h3>
          <div className="flex gap-2">
            <Button
              variant={editMode ? "default" : "outline"}
              size="sm"
              onClick={() => setEditMode(!editMode)}
            >
              <Settings className="h-4 w-4 mr-2" />
              {editMode ? "Terminer" : "Modifier"}
            </Button>
          </div>
        </div>
      )}

      {editMode && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Widgets disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {widgets.map(widget => (
                <Button
                  key={widget.id}
                  variant={activeWidgets.includes(widget.id) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleWidget(widget.id)}
                  className="justify-start"
                >
                  {activeWidgets.includes(widget.id) ? (
                    <X className="h-3 w-3 mr-1" />
                  ) : (
                    <Plus className="h-3 w-3 mr-1" />
                  )}
                  {widget.title}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <ResponsiveGridLayout
        className="layout"
        layouts={currentLayouts}
        onLayoutChange={onLayoutChange}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        isDraggable={editMode}
        isResizable={editMode}
        margin={[16, 16]}
        containerPadding={[0, 0]}
      >
        {widgets
          .filter(widget => activeWidgets.includes(widget.id))
          .map(widget => {
            const Component = widget.component;
            return (
              <div key={widget.id} className="dashboard-widget">
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{widget.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2">
                    <Component />
                  </CardContent>
                </Card>
              </div>
            );
          })}
      </ResponsiveGridLayout>
    </div>
  );
};

export default DashboardGrid;
