import java.io.File;
import java.util.Scanner;

public class MusicPlayer
{
    public static void main(String[] args)
    {
        Scanner input = new Scanner(System.in);
        
        File rootDirectory = new File("audio");
        File[] files = rootDirectory.listFiles();
        
        
        //foreach loop
        for (File file: files ){
            Audio aud = new Audio(file);
            
            Playlist.add(aud);
        }
        
        
        // request the user to add more songs to their playlist
        boolean wantToAdd = true;
        while(wantToAdd){
            System.out.print("\nWould you like to add more songs (y/n): ");
            String response = input.nextLine();
            
            wantToAdd = response.toLowerCase().equals("y");
            
            if (wantToAdd){
                System.out.print("\tAlright, provide the name of the song: ");
                String newSong = input.nextLine();
                
                Playlist.add(new Audio(newSong));
            }
            else{
                System.out.println("oh. I was just trying to be nice you know... but alright\n");
            }
        }
        
        
        // ask if the user wants to shuffle the playlist
        System.out.print("\nHey! Would you like to shuffle your playlist (y/n): ");
        String response = input.nextLine();
        
        Playlist.Shuffle(response.toLowerCase().equals("y"));
        /*if (response.toLowerCase().equals("y")){
            Playlist.Shuffle();
        }*/
        
        Playlist.Play();
    }
}
