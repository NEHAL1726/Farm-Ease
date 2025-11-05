import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { marketPrices } from "@/lib/data";
import { TrendingUp, TrendingDown } from "lucide-react";

export function MarketPrices() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Prices</CardTitle>
        <CardDescription>Real-time mandi and retail prices per quintal (100 kg).</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Commodity</TableHead>
              <TableHead className="text-right">Mandi Price (₹)</TableHead>
              <TableHead className="text-right">Retail Price (₹)</TableHead>
              <TableHead className="text-right">Spread</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marketPrices.map((price) => {
              const spread = price.retailPrice - price.mandiPrice;
              const spreadPercentage = (spread / price.mandiPrice) * 100;
              const isSpreadHigh = spreadPercentage > 100;
              return(
              <TableRow key={price.commodity}>
                <TableCell className="font-medium">{price.commodity}</TableCell>
                <TableCell className="text-right">{price.mandiPrice.toLocaleString("en-IN")}</TableCell>
                <TableCell className="text-right">{price.retailPrice.toLocaleString("en-IN")}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={isSpreadHigh ? "destructive" : "default"} className="flex items-center justify-end gap-1">
                    {isSpreadHigh ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {spreadPercentage.toFixed(0)}%
                  </Badge>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
