
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from '@/hooks/use-toast';

const Settings: React.FC = () => {
  const { toast } = useToast();
  const [storeSettings, setStoreSettings] = useState({
    name: "My Awesome Store",
    email: "contact@myawesomestore.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, City, Country",
    currency: "USD"
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    lowStockAlerts: true,
    salesReports: true,
    orderUpdates: true
  });

  const [appearance, setAppearance] = useState({
    compactView: false,
    animationEnabled: true
  });

  const handleStoreSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStoreSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveStoreSettings = () => {
    toast({
      title: "Settings Updated",
      description: "Your store settings have been saved successfully.",
    });
  };

  const handleToggleChange = (setting: string) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev],
    }));
  };

  const handleAppearanceChange = (setting: string) => {
    setAppearance(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>
                Update your store details and contact information.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Store Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  value={storeSettings.name} 
                  onChange={handleStoreSettingsChange} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={storeSettings.email} 
                  onChange={handleStoreSettingsChange} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  name="phone" 
                  type="tel" 
                  value={storeSettings.phone} 
                  onChange={handleStoreSettingsChange} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Store Address</Label>
                <Input 
                  id="address" 
                  name="address" 
                  value={storeSettings.address} 
                  onChange={handleStoreSettingsChange} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Default Currency</Label>
                <Input 
                  id="currency" 
                  name="currency" 
                  value={storeSettings.currency} 
                  onChange={handleStoreSettingsChange} 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSaveStoreSettings}>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Control how and when you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Alerts</p>
                  <p className="text-sm text-muted-foreground">
                    Receive important alerts via email.
                  </p>
                </div>
                <Switch 
                  checked={notificationSettings.emailAlerts} 
                  onCheckedChange={() => handleToggleChange('emailAlerts')}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Low Stock Alerts</p>
                  <p className="text-sm text-muted-foreground">
                    Be notified when products are running low.
                  </p>
                </div>
                <Switch 
                  checked={notificationSettings.lowStockAlerts} 
                  onCheckedChange={() => handleToggleChange('lowStockAlerts')}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Sales Reports</p>
                  <p className="text-sm text-muted-foreground">
                    Receive daily and weekly sales reports.
                  </p>
                </div>
                <Switch 
                  checked={notificationSettings.salesReports} 
                  onCheckedChange={() => handleToggleChange('salesReports')}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Order Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Get notifications about new orders.
                  </p>
                </div>
                <Switch 
                  checked={notificationSettings.orderUpdates} 
                  onCheckedChange={() => handleToggleChange('orderUpdates')}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Display Settings</CardTitle>
              <CardDescription>
                Customize how the application appears.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Compact View</p>
                  <p className="text-sm text-muted-foreground">
                    Display more content with less spacing.
                  </p>
                </div>
                <Switch 
                  checked={appearance.compactView} 
                  onCheckedChange={() => handleAppearanceChange('compactView')}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Enable Animations</p>
                  <p className="text-sm text-muted-foreground">
                    Show animations throughout the interface.
                  </p>
                </div>
                <Switch 
                  checked={appearance.animationEnabled} 
                  onCheckedChange={() => handleAppearanceChange('animationEnabled')}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Manage your account security and privacy.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Enable Two-Factor Auth</Button>
              <Button>Update Password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
