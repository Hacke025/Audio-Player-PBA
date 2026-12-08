import java.util.List;
import java.util.ArrayList;
import java.util.Collections;

public class Playlist{
    private static ArrayList<Audio> audioList = new ArrayList<>();
    
    public static void add(Audio audio)
    {
        System.out.println(audio);
        audioList.add(audio);
    }
    
    public static void Play()
    {
        System.out.println("Began playing:");
        for (int i = 0; i < audioList.size(); i++)
        {
            Audio currSong = audioList.get(i);
            currSong.Play();
        }
    }
    
    public static void Shuffle(){
        System.out.println("Okay! Shuffling...\n");
        Collections.shuffle(audioList);
    }
    
    public static void Shuffle(boolean yes){
        if (yes){
            System.out.println("Okay! Shuffling...\n");
            Collections.shuffle(audioList);
        }
        else{
            System.out.println("Oh, okay.. hmph* its not like I wanted to shuffle your playlist for you or anything >~<\n");
        }
    }
}
