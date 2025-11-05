"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Bot,
  CircleAlert,
  Loader,
  PlusCircle,
  Sparkles,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { analyzeImageAction, predictPriceAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import type { DetermineCropImageQualityOutput } from "@/ai/flows/determine-crop-image-quality";
import type { PredictBananaPriceOutput } from "@/ai/flows/predict-banana-price";

const listingSchema = z.object({
  cropType: z.string().min(1, "Crop type is required."),
  quantityKg: z.coerce
    .number()
    .min(1, "Quantity must be at least 1 kg."),
  qualityGrade: z.enum(["A", "B", "C"], {
    required_error: "Please select a quality grade.",
  }),
  location: z.string().min(1, "Location is required."),
  pricePerQuintal: z.coerce
    .number()
    .min(1, "Price must be greater than 0."),
  image: z.any().refine((files) => files?.length === 1, "Image is required."),
});

export function CreateListingDialog() {
  const [open, setOpen] = useState(false);
  const [isPredicting, startPriceTransition] = useTransition();
  const [isAnalyzing, startAnalysisTransition] = useTransition();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] =
    useState<DetermineCropImageQualityOutput | null>(null);
  const [pricePrediction, setPricePrediction] =
    useState<PredictBananaPriceOutput | null>(null);

  const { toast } = useToast();

  const form = useForm<z.infer<typeof listingSchema>>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      cropType: "banana",
      location: "Jalgaon",
      quantityKg: 1000,
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePredictPrice = () => {
    startPriceTransition(async () => {
      const formData = new FormData();
      formData.append(
        "qualityGrade",
        form.getValues("qualityGrade") || "B"
      );
      formData.append("quantityKg", form.getValues("quantityKg").toString());
      formData.append("location", form.getValues("location"));

      const result = await predictPriceAction(formData);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Prediction Failed",
          description: result.error,
        });
      } else if (result.data) {
        setPricePrediction(result.data);
        form.setValue(
          "pricePerQuintal",
          result.data.predictedPricePerKg * 100
        ); // Convert to quintal
        toast({
          title: "Price Predicted!",
          description: "AI has suggested a price for your listing.",
        });
      }
    });
  };

  const handleAnalyzeImage = () => {
    if (!imagePreview) {
      toast({
        variant: "destructive",
        title: "No Image",
        description: "Please upload an image first.",
      });
      return;
    }
    startAnalysisTransition(async () => {
      const formData = new FormData();
      formData.append("photoDataUri", imagePreview);
      const result = await analyzeImageAction(formData);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error,
        });
      } else if (result.data) {
        setAnalysisResult(result.data);
        toast({
          title: "Image Analysis Complete",
          description: `Quality Score: ${result.data.qualityScore * 100}%`,
        });
      }
    });
  };

  function onSubmit(values: z.infer<typeof listingSchema>) {
    console.log(values);
    toast({
      title: "Listing Created!",
      description:
        "Your banana listing has been successfully submitted for buyers to see.",
    });
    setOpen(false);
    form.reset();
    setImagePreview(null);
    setAnalysisResult(null);
    setPricePrediction(null);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" /> Create Listing
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Create New Produce Listing</DialogTitle>
          <DialogDescription>
            Fill in the details of your produce. Use our AI tools to help set a
            fair price and check your image quality.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
              {/* Left Side: Form Fields */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="cropType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Type</FormLabel>
                      <FormControl>
                        <Input disabled {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="quantityKg"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity (kg)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 1000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="qualityGrade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quality Grade</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select grade" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="A">Grade A</SelectItem>
                            <SelectItem value="B">Grade B</SelectItem>
                            <SelectItem value="C">Grade C</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jalgaon" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pricePerQuintal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expected Price (₹ per Quintal)</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="e.g., 300"
                            {...field}
                          />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handlePredictPrice}
                          disabled={isPredicting}
                        >
                          {isPredicting ? (
                            <Loader className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                            <Sparkles className="mr-2 h-4 w-4 text-primary" />
                          )}
                          AI Predict
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 {pricePrediction && (
                    <Alert>
                        <Bot className="h-4 w-4" />
                        <AlertTitle>AI Price Suggestion</AlertTitle>
                        <AlertDescription>
                        {pricePrediction.reason}
                        </AlertDescription>
                    </Alert>
                 )}
              </div>

              {/* Right Side: Image Upload & AI Analysis */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Produce Image</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            handleImageChange(e);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {imagePreview ? (
                  <div className="space-y-4">
                    <div className="relative w-full h-48 rounded-md overflow-hidden border">
                      <Image
                        src={imagePreview}
                        alt="Produce preview"
                        layout="fill"
                        objectFit="cover"
                      />
                    </div>
                    <Button
                      type="button"
                      className="w-full"
                      variant="secondary"
                      onClick={handleAnalyzeImage}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-4 w-4 text-primary" />
                      )}
                      Analyze Image Quality with AI
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed rounded-md text-muted-foreground">
                    <Upload className="h-8 w-8 mb-2" />
                    <p>Upload an image to see a preview</p>
                  </div>
                )}
                 {analysisResult && (
                    <Alert variant={analysisResult.isSuitable ? "default" : "destructive"}>
                        <CircleAlert className="h-4 w-4" />
                        <AlertTitle>AI Image Analysis</AlertTitle>
                        <AlertDescription className="space-y-2">
                           <p>{analysisResult.feedback}</p>
                           <div className="flex items-center gap-2">
                            <span>Quality Score:</span>
                            <Progress value={analysisResult.qualityScore * 100} className="w-1/2" />
                            <span>{(analysisResult.qualityScore * 100).toFixed(0)}%</span>
                           </div>
                        </AlertDescription>
                    </Alert>
                 )}
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Create Listing</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
