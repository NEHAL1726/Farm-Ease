import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { listings } from "@/lib/data";
import { MapPin, Weight, Sprout, Handshake } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export function Listings() {
  return (
    <div className="mt-6">
      <Tabs defaultValue="all">
        <div className="flex items-center gap-4">
          <TabsList>
            <TabsTrigger value="all">All Listings</TabsTrigger>
            <TabsTrigger value="my-offers">My Offers</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <Select defaultValue="jalgaon">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jalgaon">Jalgaon</SelectItem>
                <SelectItem value="bhusawal">Bhusawal</SelectItem>
                <SelectItem value="raver">Raver</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="a-grade">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="a-grade">A Grade</SelectItem>
                <SelectItem value="b-grade">B Grade</SelectItem>
                <SelectItem value="c-grade">C Grade</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
            {listings.map((listing) => (
              <Card key={listing.id} className="flex flex-col overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative">
                    <Image
                      src={listing.imageUrl}
                      alt={`Image of ${listing.crop}`}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={listing.imageHint}
                    />
                    <Badge variant="secondary" className="absolute top-2 right-2">
                      Grade: {listing.grade}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src={listing.farmerAvatarUrl} alt={listing.farmerName} />
                      <AvatarFallback>{listing.farmerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{listing.crop}</CardTitle>
                      <CardDescription>by {listing.farmerName}</CardDescription>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Weight className="h-4 w-4" />
                      <span>{listing.quantity} kg available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sprout className="h-4 w-4" />
                      <span className="font-bold text-primary">₹{listing.price} / quintal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.location}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Handshake className="mr-2 h-4 w-4" /> Make Offer
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="my-offers">
            <div className="flex flex-col items-center justify-center h-96">
                <p className="text-muted-foreground">You have not made any offers yet.</p>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
